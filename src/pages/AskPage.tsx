import { useState, type FormEvent } from 'react'
import { Send, Volume2, Square, Loader2, MessageCircleQuestion } from 'lucide-react'
import type { QaEntry } from '../types'
import { askQuestion } from '../lib/ai'
import { toggleSpeakKorean, useSpeakingId } from '../lib/tts'

export default function AskPage() {
  const [input, setInput] = useState('')
  const [history, setHistory] = useState<QaEntry[]>([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const speakingId = useSpeakingId()

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    const question = input.trim()
    if (!question || loading) return
    setLoading(true)
    setError(null)
    try {
      const entry = await askQuestion(question)
      setHistory((prev) => [entry, ...prev])
      setInput('')
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Có lỗi xảy ra, vui lòng thử lại.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="flex flex-col gap-4">
      <h1 className="text-[22px] font-semibold tracking-[-0.02em] text-ink">Hỏi đáp</h1>
      <p className="text-[14px] text-ink-soft">
        Nhập câu hỏi bằng tiếng Việt, ứng dụng sẽ đưa ra câu tiếng Hàn tương ứng.
      </p>

      <form onSubmit={handleSubmit} className="flex items-center gap-2">
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Ví dụ: Làm sao để hỏi giá tiền?"
          className="h-12 flex-1 rounded-full border border-[var(--color-hairline)] bg-white px-4 text-[14px] outline-none placeholder:text-ink-faint focus:border-primary"
        />
        <button
          type="submit"
          disabled={loading || !input.trim()}
          aria-label="Gửi câu hỏi"
          className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-primary text-white active:scale-95 disabled:opacity-40"
        >
          {loading ? <Loader2 size={19} className="animate-spin" /> : <Send size={19} strokeWidth={1.8} />}
        </button>
      </form>

      {error && <p className="text-[13px] text-ink-soft">{error}</p>}

      {history.length === 0 && !loading && (
        <div className="mt-8 flex flex-col items-center gap-2 text-center text-ink-soft">
          <MessageCircleQuestion size={34} strokeWidth={1.6} className="text-primary" />
          <p className="text-[14px]">Hãy thử hỏi điều bạn thắc mắc khi đi du lịch nhé!</p>
        </div>
      )}

      <div className="flex flex-col gap-3">
        {history.map((entry, i) => {
          const speaking = speakingId === entry.createdAt
          return (
            <div
              key={`${entry.createdAt}-${i}`}
              className="rounded-[18px] border border-[var(--color-hairline)] bg-white p-4"
            >
              <p className="text-[12px] font-semibold text-primary">{entry.question}</p>
              <p className="mt-1.5 text-[18px] font-semibold tracking-[-0.01em] text-ink">
                {entry.korean}
              </p>
              {entry.romanization && (
                <p className="mt-0.5 text-[13px] text-ink-soft">{entry.romanization}</p>
              )}
              <p className="mt-1.5 text-[14px] text-ink">{entry.vietnamese}</p>
              <button
                type="button"
                onClick={() => toggleSpeakKorean(entry.createdAt, entry.korean)}
                aria-label={speaking ? 'Dừng phát âm' : 'Phát âm'}
                className={`mt-3 flex h-10 w-10 items-center justify-center rounded-full active:scale-95 ${
                  speaking ? 'bg-primary text-white' : 'bg-[var(--color-chip)] text-ink'
                }`}
              >
                {speaking ? (
                  <Square size={14} strokeWidth={1.8} fill="currentColor" />
                ) : (
                  <Volume2 size={17} strokeWidth={1.8} />
                )}
              </button>
            </div>
          )
        })}
      </div>
    </div>
  )
}
