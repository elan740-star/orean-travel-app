import { Volume2, Check } from 'lucide-react'
import type { Sentence } from '../types'
import { speakKorean } from '../lib/tts'
import { useProgress } from '../state/ProgressContext'

interface SentenceCardProps {
  sentence: Sentence
}

export default function SentenceCard({ sentence }: SentenceCardProps) {
  const { progress, practiceSentence } = useProgress()
  const done = progress.practicedSentenceIds.includes(sentence.id)

  return (
    <div className="rounded-[18px] border border-[var(--color-hairline)] bg-white p-4">
      {sentence.situation && (
        <span className="mb-1 inline-block rounded-full bg-[var(--color-primary-dim)] px-2 py-0.5 text-[11px] font-semibold text-primary">
          {sentence.situation}
        </span>
      )}
      <p className="text-[19px] font-semibold tracking-[-0.01em] text-ink">{sentence.korean}</p>
      <p className="mt-0.5 text-[13px] text-ink-soft">{sentence.romanization}</p>
      <p className="mt-1.5 text-[15px] text-ink">{sentence.vietnamese}</p>

      <div className="mt-3.5 flex items-center gap-2">
        <button
          type="button"
          onClick={() => speakKorean(sentence.korean)}
          aria-label="Phát âm"
          className="flex h-11 w-11 items-center justify-center rounded-full bg-[var(--color-chip)] text-ink active:scale-95"
        >
          <Volume2 size={19} strokeWidth={1.8} />
        </button>
        <button
          type="button"
          onClick={() => practiceSentence(sentence.id)}
          className={`flex h-11 flex-1 items-center justify-center gap-1.5 rounded-full text-[14px] font-medium transition-colors active:scale-95 ${
            done ? 'bg-primary text-white' : 'border border-primary text-primary'
          }`}
        >
          <Check size={17} strokeWidth={2} />
          {done ? 'Đã đọc theo' : 'Tôi đã đọc theo'}
        </button>
      </div>
    </div>
  )
}
