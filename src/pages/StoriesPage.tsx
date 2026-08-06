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
      <h1 className="text-xl font-extrabold text-ink">Câu chuyện</h1>

      <div className="flex items-center gap-2 rounded-full border border-gray-200 bg-white px-3.5 py-2.5 shadow-sm">
        <Search size={18} className="text-ink-soft" />
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Tìm theo từ khóa, ví dụ: taxi, khách sạn..."
          className="flex-1 bg-transparent text-sm outline-none placeholder:text-gray-400"
        />
      </div>

      <div className="flex flex-col gap-3">
        {filtered.map((s) => (
          <StoryPreviewCard key={s.id} story={s} />
        ))}
      </div>

      {query.trim() && filtered.length === 0 && (
        <div className="rounded-2xl border border-dashed border-mint bg-mint-light p-4 text-center">
          <p className="text-sm text-ink">
            Chưa có câu chuyện sẵn cho "{query.trim()}". Để AI viết một câu chuyện mới nhé?
          </p>
          {error && <p className="mt-2 text-xs text-coral-dark">{error}</p>}
          <button
            type="button"
            onClick={handleGenerate}
            disabled={loading}
            className="mt-3 inline-flex items-center gap-2 rounded-full bg-mint px-4 py-2 text-sm font-bold text-white active:scale-95 disabled:opacity-60"
          >
            {loading ? <Loader2 size={16} className="animate-spin" /> : <Sparkles size={16} />}
            {loading ? 'Đang tạo truyện...' : 'Tạo bằng AI'}
          </button>
        </div>
      )}
    </div>
  )
}
