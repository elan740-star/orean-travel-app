import { useState } from 'react'
import { useParams, useLocation, Link } from 'react-router-dom'
import { ChevronLeft, Volume2, Check, Languages } from 'lucide-react'
import { STORIES } from '../data'
import type { Story } from '../types'
import { speakKorean } from '../lib/tts'
import { useProgress } from '../state/ProgressContext'

export default function StoryDetailPage() {
  const { id } = useParams<{ id: string }>()
  const location = useLocation()
  const { progress, readStory } = useProgress()
  const [showTranslation, setShowTranslation] = useState(false)

  const stateStory = (location.state as { story?: Story } | null)?.story
  const story = stateStory ?? STORIES.find((s) => s.id === id)

  if (!story) {
    return (
      <div className="flex flex-col items-center gap-3 pt-10 text-center">
        <p className="text-sm text-ink-soft">Không tìm thấy câu chuyện này.</p>
        <Link to="/cau-chuyen" className="text-sm font-bold text-coral">
          Quay lại danh sách
        </Link>
      </div>
    )
  }

  const done = progress.readStoryIds.includes(story.id)

  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center gap-2">
        <Link
          to="/cau-chuyen"
          aria-label="Quay lại"
          className="flex h-9 w-9 items-center justify-center rounded-full bg-gray-100 text-ink"
        >
          <ChevronLeft size={20} />
        </Link>
        <h1 className="text-lg font-extrabold text-ink">{story.title ?? story.keyword}</h1>
      </div>

      <div className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
        <p className="whitespace-pre-line text-base leading-relaxed text-ink">{story.korean}</p>

        {showTranslation && (
          <p className="mt-3 whitespace-pre-line rounded-xl bg-mint-light p-3 text-sm leading-relaxed text-ink">
            {story.vietnamese}
          </p>
        )}

        <div className="mt-4 flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => speakKorean(story.korean, 0.95)}
            className="flex h-11 items-center gap-1.5 rounded-full bg-mint-light px-4 text-sm font-bold text-mint-dark active:scale-95"
          >
            <Volume2 size={18} />
            Nghe toàn bộ
          </button>
          <button
            type="button"
            onClick={() => setShowTranslation((v) => !v)}
            className="flex h-11 items-center gap-1.5 rounded-full bg-gray-100 px-4 text-sm font-bold text-ink-soft active:scale-95"
          >
            <Languages size={18} />
            {showTranslation ? 'Ẩn bản dịch' : 'Xem bản dịch'}
          </button>
          <button
            type="button"
            onClick={() => readStory(story.id)}
            className={`flex h-11 flex-1 items-center justify-center gap-1.5 rounded-full text-sm font-bold active:scale-95 ${
              done ? 'bg-coral text-white' : 'bg-gray-100 text-ink-soft'
            }`}
          >
            <Check size={18} />
            {done ? 'Đã đọc xong' : 'Đánh dấu đã đọc'}
          </button>
        </div>
      </div>
    </div>
  )
}
