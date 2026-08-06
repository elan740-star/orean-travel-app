import Anthropic from '@anthropic-ai/sdk'
import { SENTENCES, STORIES } from '../data'
import type { QaEntry, Story } from '../types'

// Gọi Anthropic API trực tiếp từ trình duyệt. Vì đây là ứng dụng cá nhân/chia sẻ
// cho bạn bè (không có máy chủ riêng), API key được nhúng trong bundle công khai
// dù đã để trong .env — không phù hợp nếu chia sẻ rộng rãi. Trước khi phát hành
// công khai, nên chuyển lời gọi này sang một Vercel serverless function.
const API_KEY = import.meta.env.VITE_ANTHROPIC_API_KEY as string | undefined
const MODEL = (import.meta.env.VITE_ANTHROPIC_MODEL as string) || 'claude-sonnet-5'

let client: Anthropic | null = null
function getClient(): Anthropic | null {
  if (!API_KEY) return null
  if (!client) client = new Anthropic({ apiKey: API_KEY, dangerouslyAllowBrowser: true })
  return client
}

const CACHE_KEY = 'kta_ai_cache_v1'

interface AiCache {
  qa: Record<string, QaEntry>
  stories: Record<string, Story>
}

function loadCache(): AiCache {
  try {
    const raw = localStorage.getItem(CACHE_KEY)
    if (!raw) return { qa: {}, stories: {} }
    return JSON.parse(raw) as AiCache
  } catch {
    return { qa: {}, stories: {} }
  }
}

function saveCache(cache: AiCache): void {
  localStorage.setItem(CACHE_KEY, JSON.stringify(cache))
}

function normalize(text: string): string {
  return text.trim().toLowerCase().replace(/\s+/g, ' ')
}

function tokenize(text: string): string[] {
  return normalize(text)
    .split(/[^\p{L}\p{N}]+/u)
    .filter((w) => w.length > 0)
}

function searchLocalSentence(query: string) {
  const queryWords = tokenize(query)
  if (queryWords.length === 0) return null

  let best: (typeof SENTENCES)[number] | null = null
  let bestScore = 0

  for (const sentence of SENTENCES) {
    const targetWords = new Set(tokenize(sentence.vietnamese))
    const matched = queryWords.filter((w) => targetWords.has(w)).length
    const score = matched / queryWords.length
    if (score > bestScore) {
      bestScore = score
      best = sentence
    }
  }

  return bestScore >= 0.5 ? best : null
}

export async function askQuestion(question: string): Promise<QaEntry> {
  const key = normalize(question)
  const cache = loadCache()
  if (cache.qa[key]) return cache.qa[key]

  const localMatch = searchLocalSentence(question)
  if (localMatch) {
    const entry: QaEntry = {
      question,
      korean: localMatch.korean,
      vietnamese: localMatch.vietnamese,
      romanization: localMatch.romanization,
      source: 'local',
      createdAt: new Date().toISOString(),
    }
    cache.qa[key] = entry
    saveCache(cache)
    return entry
  }

  const anthropic = getClient()
  if (!anthropic) {
    throw new Error(
      'Chưa cấu hình VITE_ANTHROPIC_API_KEY nên không thể hỏi AI. Vui lòng thử một câu hỏi khác hoặc thêm API key vào .env.',
    )
  }

  const prompt = `Bạn là gia sư tiếng Hàn cho người Việt chuẩn bị du lịch Hàn Quốc.
Người dùng hỏi (tiếng Việt): "${question}"

Hãy trả lời CHỈ bằng JSON đúng định dạng sau, không thêm chữ nào khác, không dùng markdown code block:
{"korean": "câu trả lời tiếng Hàn thực tế dùng được khi đi du lịch, khoảng 40 ký tự", "romanization": "phiên âm La-tinh của câu tiếng Hàn đó", "vietnamese": "giải thích ngắn gọn bằng tiếng Việt về ý nghĩa và khi nào dùng câu này"}`

  const response = await anthropic.messages.create({
    model: MODEL,
    max_tokens: 512,
    messages: [{ role: 'user', content: prompt }],
  })

  const textBlock = response.content.find((b) => b.type === 'text')
  if (!textBlock || textBlock.type !== 'text') {
    throw new Error('AI không trả về nội dung hợp lệ.')
  }

  const parsed = JSON.parse(textBlock.text) as {
    korean: string
    romanization: string
    vietnamese: string
  }

  const entry: QaEntry = {
    question,
    korean: parsed.korean,
    vietnamese: parsed.vietnamese,
    romanization: parsed.romanization,
    source: 'ai',
    createdAt: new Date().toISOString(),
  }
  cache.qa[key] = entry
  saveCache(cache)
  return entry
}

function searchLocalStory(keyword: string): Story | null {
  const key = normalize(keyword)
  return (
    STORIES.find(
      (s) =>
        normalize(s.keyword).includes(key) ||
        key.includes(normalize(s.keyword)) ||
        (s.title && normalize(s.title).includes(key)),
    ) ?? null
  )
}

export async function findOrGenerateStory(keyword: string): Promise<Story> {
  const localMatch = searchLocalStory(keyword)
  if (localMatch) return localMatch

  const key = normalize(keyword)
  const cache = loadCache()
  if (cache.stories[key]) return cache.stories[key]

  const anthropic = getClient()
  if (!anthropic) {
    throw new Error(
      'Chưa cấu hình VITE_ANTHROPIC_API_KEY nên không thể tạo truyện mới. Vui lòng thử từ khóa khác hoặc thêm API key vào .env.',
    )
  }

  const prompt = `Hãy viết một câu chuyện ngắn bằng tiếng Hàn (khoảng 400 ký tự) dành cho người Việt đang học tiếng Hàn để đi du lịch, lồng ghép tự nhiên các từ vựng/tình huống thực tế liên quan đến từ khóa: "${keyword}".

Hãy trả lời CHỈ bằng JSON đúng định dạng sau, không thêm chữ nào khác, không dùng markdown code block:
{"title": "tiêu đề ngắn bằng tiếng Hàn", "korean": "nội dung câu chuyện tiếng Hàn khoảng 400 ký tự", "vietnamese": "bản dịch tiếng Việt đầy đủ của câu chuyện"}`

  const response = await anthropic.messages.create({
    model: MODEL,
    max_tokens: 1536,
    messages: [{ role: 'user', content: prompt }],
  })

  const textBlock = response.content.find((b) => b.type === 'text')
  if (!textBlock || textBlock.type !== 'text') {
    throw new Error('AI không trả về nội dung hợp lệ.')
  }

  const parsed = JSON.parse(textBlock.text) as {
    title: string
    korean: string
    vietnamese: string
  }

  const story: Story = {
    id: `story_ai_${Date.now()}`,
    keyword,
    title: parsed.title,
    korean: parsed.korean,
    vietnamese: parsed.vietnamese,
  }
  cache.stories[key] = story
  saveCache(cache)
  return story
}
