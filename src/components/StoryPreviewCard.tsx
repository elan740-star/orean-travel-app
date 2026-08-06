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
      className="flex items-start gap-3 rounded-[18px] border border-[var(--color-hairline)] bg-white p-4 active:scale-[0.98]"
    >
      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[var(--color-chip)] text-ink">
        <ScrollText size={19} strokeWidth={1.8} />
      </div>
      <div className="min-w-0 flex-1">
        <p className="truncate text-[16px] font-semibold tracking-[-0.01em] text-ink">
          {story.title ?? story.keyword}
        </p>
        <p className="mt-0.5 line-clamp-2 text-[13px] text-ink-soft">{story.korean}</p>
      </div>
      {done && (
        <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary text-white">
          <Check size={13} strokeWidth={3} />
        </span>
      )}
    </Link>
  )
}
