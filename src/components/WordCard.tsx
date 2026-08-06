import { Volume2, Heart } from 'lucide-react'
import type { Word } from '../types'
import { speakKorean } from '../lib/tts'
import { useProgress } from '../state/ProgressContext'

interface WordCardProps {
  word: Word
}

export default function WordCard({ word }: WordCardProps) {
  const { progress, toggleFavorite, studyWord } = useProgress()
  const favorited = progress.favoriteWordIds.includes(word.id)

  return (
    <div className="flex items-center gap-3 rounded-2xl border border-gray-100 bg-white p-3.5 shadow-sm">
      <button
        type="button"
        onClick={() => {
          speakKorean(word.korean)
          studyWord(word.id)
        }}
        aria-label="Phát âm"
        className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-mint-light text-mint-dark active:scale-95"
      >
        <Volume2 size={20} />
      </button>

      <div className="min-w-0 flex-1">
        <p className="truncate text-base font-bold text-ink">{word.korean}</p>
        {word.romanization && (
          <p className="truncate text-xs text-ink-soft">{word.romanization}</p>
        )}
        <p className="truncate text-sm text-ink-soft">{word.vietnamese}</p>
      </div>

      <button
        type="button"
        onClick={() => toggleFavorite(word.id)}
        aria-label="Yêu thích"
        className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full active:scale-95"
      >
        <Heart
          size={22}
          className={favorited ? 'text-coral' : 'text-gray-300'}
          fill={favorited ? 'currentColor' : 'none'}
        />
      </button>
    </div>
  )
}
