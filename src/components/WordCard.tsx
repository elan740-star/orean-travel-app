import { Volume2, Square, Heart } from 'lucide-react'
import type { Word } from '../types'
import { toggleSpeakKorean, useSpeakingId } from '../lib/tts'
import { useProgress } from '../state/ProgressContext'

interface WordCardProps {
  word: Word
}

export default function WordCard({ word }: WordCardProps) {
  const { progress, toggleFavorite, studyWord } = useProgress()
  const favorited = progress.favoriteWordIds.includes(word.id)
  const speaking = useSpeakingId() === word.id

  return (
    <div className="flex items-center gap-3 rounded-[18px] border border-[var(--color-hairline)] bg-white p-3.5">
      <button
        type="button"
        onClick={() => {
          toggleSpeakKorean(word.id, word.korean)
          studyWord(word.id)
        }}
        aria-label={speaking ? 'Dừng phát âm' : 'Phát âm'}
        className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full active:scale-95 ${
          speaking ? 'bg-primary text-white' : 'bg-[var(--color-chip)] text-ink'
        }`}
      >
        {speaking ? (
          <Square size={16} strokeWidth={1.8} fill="currentColor" />
        ) : (
          <Volume2 size={19} strokeWidth={1.8} />
        )}
      </button>

      <div className="min-w-0 flex-1">
        <p className="truncate text-[17px] font-semibold tracking-[-0.01em] text-ink">{word.korean}</p>
        {word.romanization && (
          <p className="truncate text-[12px] text-ink-soft">{word.romanization}</p>
        )}
        <p className="truncate text-[14px] text-ink-soft">{word.vietnamese}</p>
      </div>

      <button
        type="button"
        onClick={() => toggleFavorite(word.id)}
        aria-label="Yêu thích"
        className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full active:scale-95"
      >
        <Heart
          size={21}
          className={favorited ? 'text-primary' : 'text-ink-faint'}
          fill={favorited ? 'currentColor' : 'none'}
          strokeWidth={1.8}
        />
      </button>
    </div>
  )
}
