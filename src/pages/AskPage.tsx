import { useState, type FormEvent } from 'react'
import { Send, Volume2, Loader2, MessageCircleQuestion } from 'lucide-react'
import type { QaEntry } from '../types'
import { askQuestion } from '../lib/ai'
import { speakKorean } from '../lib/tts'

export default function AskPage() {
  const [input, setInput] = useState('')
  const [history, setHistory] = useState<QaEntry[]>([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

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
      <h1 className="text-xl font-extrabold text-ink">Hỏi đáp</h1>
      <p className="text-sm text-ink-soft">
        Nhập câu hỏi bằng tiếng Việt, ứng dụng sẽ đưa ra câu tiếng Hàn tương ứng.
      </p>

      <form onSubmit={handleSubmit} className="flex items-center gap-2">
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Ví dụ: Làm sao để hỏi giá tiền?"
          className="h-12 flex-1 rounded-full border border-gray-200 bg-white px-4 text-sm outline-none shadow-sm placeholder:text-gray-400 focus:border-coral"
        />
        <button
          type="submit"
          disabled={loading || !input.trim()}
          aria-label="Gửi câu hỏi"
          className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-coral text-white active:scale-95 disabled:opacity-50"
        >
          {loading ? <Loader2 size={20} className="animate-spin" /> : <Send size={20} />}
        </button>
      </form>

      {error && <p className="text-sm text-coral-dark">{error}</p>}

      {history.length === 0 && !loading && (
        <div className="mt-8 flex flex-col items-center gap-2 text-center text-ink-soft">
          <MessageCircleQuestion size={36} className="text-mint" />
          <p className="text-sm">Hãy thử hỏi điều bạn thắc mắc khi đi du lịch nhé!</p>
        </div>
      )}

      <div className="flex flex-col gap-3">
        {history.map((entry, i) => (
          <div key={`${entry.question}-${i}`} className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
            <p className="text-xs font-semibold text-mint-dark">{entry.question}</p>
            <p className="mt-1.5 text-lg font-bold text-ink">{entry.korean}</p>
            {entry.romanization && (
              <p className="mt-0.5 text-sm text-ink-soft">{entry.romanization}</p>
            )}
            <p className="mt-1.5 text-sm text-ink">{entry.vietnamese}</p>
            <button
              type="button"
              onClick={() => speakKorean(entry.korean)}
              aria-label="Phát âm"
              className="mt-3 flex h-10 w-10 items-center justify-center rounded-full bg-mint-light text-mint-dark active:scale-95"
            >
              <Volume2 size={18} />
            </button>
          </div>
        ))}
      </div>
    </div>
  )
}
