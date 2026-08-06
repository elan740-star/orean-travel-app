import { Link } from 'react-router-dom'
import { ScrollText, Check } from 'lucide-react'
import type { Story } from '../types'
import { useProgress } from '../state/ProgressContext'

interface StoryPreviewCardProps {
  story: Story
}

export default function StoryPreviewCard({ story }: StoryPreviewCardProps) {
  const { progress } = useProgress()
  const done = progress.readStoryIds.includes(story.id)

  return (
    <Link
      to={`/cau-chuyen/${encodeURIComponent(story.id)}`}
      state={{ story }}
      className="flex items-start gap-3 rounded-2xl border border-gray-100 bg-white p-4 shadow-sm active:scale-[0.98]"
    >
      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-coral-light text-coral">
        <ScrollText size={20} />
      </div>
      <div className="min-w-0 flex-1">
        <p className="truncate text-base font-bold text-ink">{story.title ?? story.keyword}</p>
        <p className="mt-0.5 line-clamp-2 text-sm text-ink-soft">{story.korean}</p>
      </div>
      {done && (
        <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-mint text-white">
          <Check size={14} strokeWidth={3} />
        </span>
      )}
    </Link>
  )
}
