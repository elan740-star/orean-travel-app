// Phát âm tiếng Hàn bằng Web Speech API (miễn phí, phiên bản 1).
// Tách riêng thành hàm speakKorean() để sau này có thể thay bằng TTS trả phí
// (Naver Clova, v.v.) mà không cần sửa các nơi gọi TTS trong UI.

let cachedVoice: SpeechSynthesisVoice | null = null
let voicesReady = false

function loadVoices(): SpeechSynthesisVoice[] {
  if (typeof window === 'undefined' || !window.speechSynthesis) return []
  return window.speechSynthesis.getVoices()
}

function pickKoreanVoice(): SpeechSynthesisVoice | null {
  const voices = loadVoices()
  if (voices.length === 0) return null
  voicesReady = true
  return (
    voices.find((v) => v.lang === 'ko-KR') ??
    voices.find((v) => v.lang.startsWith('ko')) ??
    null
  )
}

if (typeof window !== 'undefined' && window.speechSynthesis) {
  window.speechSynthesis.onvoiceschanged = () => {
    cachedVoice = pickKoreanVoice()
  }
}

export function isTtsSupported(): boolean {
  return typeof window !== 'undefined' && 'speechSynthesis' in window
}

export function speakKorean(text: string, rate = 0.9): void {
  if (!isTtsSupported()) return
  if (!voicesReady) cachedVoice = pickKoreanVoice()

  window.speechSynthesis.cancel()
  const utterance = new SpeechSynthesisUtterance(text)
  utterance.lang = 'ko-KR'
  utterance.rate = rate
  if (cachedVoice) utterance.voice = cachedVoice
  window.speechSynthesis.speak(utterance)
}

export function stopSpeaking(): void {
  if (isTtsSupported()) window.speechSynthesis.cancel()
}
