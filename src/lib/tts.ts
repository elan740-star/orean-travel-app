import { useSyncExternalStore } from 'react'

// Phát âm tiếng Hàn bằng Web Speech API (miễn phí, phiên bản 1).
// Tách riêng thành các hàm speak/stop/toggle để sau này có thể thay bằng TTS trả phí
// (Naver Clova, v.v.) mà không cần sửa các nơi gọi TTS trong UI.

let cachedVoice: SpeechSynthesisVoice | null = null
let voicesReady = false

function loadVoices(): SpeechSynthesisVoice[] {
  if (typeof window === 'undefined' || !window.speechSynthesis) return []
  return window.speechSynthesis.getVoices()
}

// Chấm điểm để chọn giọng tiếng Hàn nghe tự nhiên/giống người nhất trong số
// các giọng hệ điều hành cung cấp — ưu tiên giọng mạng (thường chất lượng cao
// hơn giọng cài sẵn) và các giọng "premium/enhanced" thay vì giọng robot mặc định.
function scoreVoice(v: SpeechSynthesisVoice): number {
  const name = v.name.toLowerCase()
  let score = 0
  if (v.lang === 'ko-KR') score += 5
  else if (v.lang.toLowerCase().startsWith('ko')) score += 2
  else return -100

  if (name.includes('yuna')) score += 10 // giọng nữ cao cấp trên macOS/iOS
  if (name.includes('google')) score += 8 // giọng mạng của Chrome, tự nhiên hơn
  if (name.includes('premium') || name.includes('enhanced') || name.includes('neural')) score += 6
  if (name.includes('female') || name.includes('여성')) score += 2
  if (name.includes('compact')) score -= 6 // giọng robot chất lượng thấp
  if (!v.localService) score += 2

  return score
}

function pickKoreanVoice(): SpeechSynthesisVoice | null {
  const voices = loadVoices()
  if (voices.length === 0) return null
  voicesReady = true

  let best: SpeechSynthesisVoice | null = null
  let bestScore = -Infinity
  for (const v of voices) {
    const score = scoreVoice(v)
    if (score > bestScore) {
      bestScore = score
      best = v
    }
  }
  return bestScore > -100 ? best : null
}

if (typeof window !== 'undefined' && window.speechSynthesis) {
  window.speechSynthesis.onvoiceschanged = () => {
    cachedVoice = pickKoreanVoice()
  }
}

export function isTtsSupported(): boolean {
  return typeof window !== 'undefined' && 'speechSynthesis' in window
}

// Trạng thái "đang phát" toàn cục — dùng chung cho mọi nút TTS trong app để:
// (1) một nút có thể hiển thị nút Dừng thay vì Phát khi đang đọc, và
// (2) khi rời màn hình, hàm dừng phát chung (xem Layout) luôn biết cần dừng gì.
let currentId: string | null = null
const listeners = new Set<() => void>()

function notify(): void {
  for (const listener of listeners) listener()
}

function setCurrentId(id: string | null): void {
  if (currentId === id) return
  currentId = id
  notify()
}

export function subscribeSpeaking(listener: () => void): () => void {
  listeners.add(listener)
  return () => listeners.delete(listener)
}

export function getSpeakingId(): string | null {
  return currentId
}

export function useSpeakingId(): string | null {
  return useSyncExternalStore(subscribeSpeaking, getSpeakingId, () => null)
}

export function speakKorean(id: string, text: string, rate = 0.92): void {
  if (!isTtsSupported()) return
  if (!voicesReady) cachedVoice = pickKoreanVoice()

  window.speechSynthesis.cancel()

  const utterance = new SpeechSynthesisUtterance(text)
  utterance.lang = 'ko-KR'
  utterance.rate = rate
  utterance.pitch = 1.04
  if (cachedVoice) utterance.voice = cachedVoice

  const finish = () => {
    if (currentId === id) setCurrentId(null)
  }
  utterance.onend = finish
  utterance.onerror = finish

  setCurrentId(id)
  window.speechSynthesis.speak(utterance)
}

export function stopSpeaking(): void {
  if (isTtsSupported()) window.speechSynthesis.cancel()
  setCurrentId(null)
}

export function toggleSpeakKorean(id: string, text: string, rate?: number): void {
  if (currentId === id) {
    stopSpeaking()
  } else {
    speakKorean(id, text, rate)
  }
}
