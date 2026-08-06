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
    <div className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
      {sentence.situation && (
        <span className="mb-1 inline-block rounded-full bg-mint-light px-2 py-0.5 text-[11px] font-semibold text-mint-dark">
          {sentence.situation}
        </span>
      )}
      <p className="text-lg font-bold text-ink">{sentence.korean}</p>
      <p className="mt-0.5 text-sm text-ink-soft">{sentence.romanization}</p>
      <p className="mt-1.5 text-sm text-ink">{sentence.vietnamese}</p>

      <div className="mt-3 flex items-center gap-2">
        <button
          type="button"
          onClick={() => speakKorean(sentence.korean)}
          aria-label="Phát âm"
          className="flex h-11 w-11 items-center justify-center rounded-full bg-mint-light text-mint-dark active:scale-95"
        >
          <Volume2 size={20} />
        </button>
        <button
          type="button"
          onClick={() => practiceSentence(sentence.id)}
          className={`flex h-11 flex-1 items-center justify-center gap-1.5 rounded-full text-sm font-bold transition-colors active:scale-95 ${
            done ? 'bg-coral text-white' : 'bg-gray-100 text-ink-soft'
          }`}
        >
          <Check size={18} />
          {done ? 'Đã đọc theo' : 'Tôi đã đọc theo'}
        </button>
      </div>
    </div>
  )
}
