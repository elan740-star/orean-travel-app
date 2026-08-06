import { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Search, Sparkles, Loader2 } from 'lucide-react'
import { STORIES } from '../data'
import StoryPreviewCard from '../components/StoryPreviewCard'
import { findOrGenerateStory } from '../lib/ai'

export default function StoriesPage() {
  const [query, setQuery] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const navigate = useNavigate()

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return STORIES
    return STORIES.filter(
      (s) =>
        s.keyword.toLowerCase().includes(q) ||
        s.title?.toLowerCase().includes(q) ||
        s.korean.toLowerCase().includes(q),
    )
  }, [query])

  const handleGenerate = async () => {
    if (!query.trim()) return
    setLoading(true)
    setError(null)
    try {
      const story = await findOrGenerateStory(query.trim())
      navigate(`/cau-chuyen/${encodeURIComponent(story.id)}`, { state: { story } })
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Có lỗi xảy ra, vui lòng thử lại.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="flex flex-col gap-4">
      <h1 className="text-[22px] font-semibold tracking-[-0.02em] text-ink">Câu chuyện</h1>

      <div className="flex items-center gap-2 rounded-full border border-[var(--color-hairline)] bg-white px-3.5 py-2.5">
        <Search size={17} strokeWidth={1.8} className="text-ink-soft" />
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Tìm theo từ khóa, ví dụ: taxi, khách sạn..."
          className="flex-1 bg-transparent text-[14px] outline-none placeholder:text-ink-faint"
        />
      </div>

      <div className="flex flex-col gap-3">
        {filtered.map((s) => (
          <StoryPreviewCard key={s.id} story={s} />
        ))}
      </div>

      {query.trim() && filtered.length === 0 && (
        <div className="rounded-[18px] border border-[var(--color-hairline)] bg-parchment p-4 text-center">
          <p className="text-[14px] text-ink">
            Chưa có câu chuyện sẵn cho "{query.trim()}". Để AI viết một câu chuyện mới nhé?
          </p>
          {error && <p className="mt-2 text-[12px] text-ink-soft">{error}</p>}
          <button
            type="button"
            onClick={handleGenerate}
            disabled={loading}
            className="mt-3 inline-flex items-center gap-2 rounded-full bg-primary px-4 py-2 text-[14px] font-medium text-white active:scale-95 disabled:opacity-60"
          >
            {loading ? <Loader2 size={15} className="animate-spin" /> : <Sparkles size={15} />}
            {loading ? 'Đang tạo truyện...' : 'Tạo bằng AI'}
          </button>
        </div>
      )}
    </div>
  )
}
