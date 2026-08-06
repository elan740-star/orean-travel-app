import sentencesJson from './sentences.json'
import wordsJson from './words.json'
import storiesJson from './stories.json'
import type { Sentence, Word, Story, Category } from '../types'

export const SENTENCES: Sentence[] = sentencesJson.sentences as Sentence[]
export const WORDS: Word[] = wordsJson.words as Word[]
export const STORIES: Story[] = storiesJson.stories as Story[]

export const CATEGORIES: Category[] = [
  '인사/기본표현',
  '공항/입국',
  '호텔',
  '식당/카페',
  '대중교통',
  '관광지',
  '쇼핑',
  '병원/약국',
  '위급상황',
]

export const CATEGORY_LABEL_VI: Record<Category, string> = {
  '인사/기본표현': 'Chào hỏi & Cơ bản',
  '공항/입국': 'Sân bay & Nhập cảnh',
  '호텔': 'Khách sạn',
  '식당/카페': 'Nhà hàng & Quán cà phê',
  '대중교통': 'Giao thông công cộng',
  '관광지': 'Điểm tham quan',
  '쇼핑': 'Mua sắm',
  '병원/약국': 'Bệnh viện & Hiệu thuốc',
  '위급상황': 'Tình huống khẩn cấp',
}

export const CATEGORY_EMOJI: Record<Category, string> = {
  '인사/기본표현': '👋',
  '공항/입국': '✈️',
  '호텔': '🏨',
  '식당/카페': '🍽️',
  '대중교통': '🚇',
  '관광지': '📷',
  '쇼핑': '🛍️',
  '병원/약국': '💊',
  '위급상황': '🚨',
}

export function sentencesByCategory(category: Category): Sentence[] {
  return SENTENCES.filter((s) => s.category === category)
}

export function wordsByCategory(category: Category): Word[] {
  return WORDS.filter((w) => w.category === category)
}
