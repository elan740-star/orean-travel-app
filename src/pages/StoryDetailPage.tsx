import { useState } from 'react'
import { useParams, useLocation, Link } from 'react-router-dom'
import { ChevronLeft, Volume2, Square, Check, Languages } from 'lucide-react'
import { STORIES } from '../data'
import type { Story } from '../types'
import { toggleSpeakKorean, useSpeakingId } from '../lib/tts'
import { useProgress } from '../state/ProgressContext'

export default function StoryDetailPage() {
  const { id } = useParams<{ id: string }>()
  const location = useLocation()
  const { progress, readStory } = useProgress()
  const [showTranslation, setShowTranslation] = useState(false)
  const speakingId = useSpeakingId()

  const stateStory = (location.state as { story?: Story } | null)?.story
  const story = stateStory ?? STORIES.find((s) => s.id === id)

  if (!story) {
    return (
      <div className="flex flex-col items-center gap-3 pt-10 text-center">
        <p className="text-[14px] text-ink-soft">Không tìm thấy câu chuyện này.</p>
        <Link to="/cau-chuyen" className="text-[14px] font-semibold text-primary">
          Quay lại danh sách
        </Link>
      </div>
    )
  }

  const done = progress.readStoryIds.includes(story.id)
  const speaking = speakingId === story.id

  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center gap-2">
        <Link
          to="/cau-chuyen"
          aria-label="Quay lại"
          className="flex h-9 w-9 items-center justify-center rounded-full bg-[var(--color-chip)] text-ink"
        >
          <ChevronLeft size={19} strokeWidth={2} />
        </Link>
        <h1 className="text-[18px] font-semibold tracking-[-0.01em] text-ink">
          {story.title ?? story.keyword}
        </h1>
      </div>

      <div className="rounded-[18px] border border-[var(--color-hairline)] bg-white p-4">
        <p className="whitespace-pre-line text-[17px] leading-relaxed text-ink">{story.korean}</p>

        {showTranslation && (
          <p className="mt-3 whitespace-pre-line rounded-[11px] bg-parchment p-3 text-[14px] leading-relaxed text-ink">
            {story.vietnamese}
          </p>
        )}

        <div className="mt-4 flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => toggleSpeakKorean(story.id, story.korean, 0.95)}
            className={`flex h-11 items-center gap-1.5 rounded-full px-4 text-[14px] font-medium active:scale-95 ${
              speaking ? 'bg-primary text-white' : 'bg-[var(--color-chip)] text-ink'
            }`}
          >
            {speaking ? (
              <Square size={15} strokeWidth={1.8} fill="currentColor" />
            ) : (
              <Volume2 size={17} strokeWidth={1.8} />
            )}
            {speaking ? 'Dừng đọc' : 'Nghe toàn bộ'}
          </button>
          <button
            type="button"
            onClick={() => setShowTranslation((v) => !v)}
            className="flex h-11 items-center gap-1.5 rounded-full bg-[var(--color-chip)] px-4 text-[14px] font-medium text-ink active:scale-95"
          >
            <Languages size={17} strokeWidth={1.8} />
            {showTranslation ? 'Ẩn bản dịch' : 'Xem bản dịch'}
          </button>
          <button
            type="button"
            onClick={() => readStory(story.id)}
            className={`flex h-11 flex-1 items-center justify-center gap-1.5 rounded-full text-[14px] font-medium active:scale-95 ${
              done ? 'bg-primary text-white' : 'border border-primary text-primary'
            }`}
          >
            <Check size={17} strokeWidth={2} />
            {done ? 'Đã đọc xong' : 'Đánh dấu đã đọc'}
          </button>
        </div>
      </div>
    </div>
  )
}
