import { useMemo, useState } from 'react'
import { Heart } from 'lucide-react'
import { CATEGORIES, CATEGORY_LABEL_VI, WORDS } from '../data'
import type { Category } from '../types'
import WordCard from '../components/WordCard'
import { useProgress } from '../state/ProgressContext'

export default function VocabularyPage() {
  const [activeCategory, setActiveCategory] = useState<Category | 'all'>('all')
  const [favoritesOnly, setFavoritesOnly] = useState(false)
  const { progress } = useProgress()

  const words = useMemo(() => {
    let list = activeCategory === 'all' ? WORDS : WORDS.filter((w) => w.category === activeCategory)
    if (favoritesOnly) {
      list = list.filter((w) => progress.favoriteWordIds.includes(w.id))
    }
    return list
  }, [activeCategory, favoritesOnly, progress.favoriteWordIds])

  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center justify-between">
        <h1 className="text-xl font-extrabold text-ink">Sổ từ vựng</h1>
        <button
          type="button"
          onClick={() => setFavoritesOnly((v) => !v)}
          className={`flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-bold ${
            favoritesOnly ? 'bg-coral text-white' : 'bg-gray-100 text-ink-soft'
          }`}
        >
          <Heart size={14} fill={favoritesOnly ? 'currentColor' : 'none'} />
          Yêu thích
        </button>
      </div>

      <div className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1">
        <button
          type="button"
          onClick={() => setActiveCategory('all')}
          className={`shrink-0 rounded-full px-3.5 py-1.5 text-xs font-bold ${
            activeCategory === 'all' ? 'bg-mint text-white' : 'bg-gray-100 text-ink-soft'
          }`}
        >
          Tất cả
        </button>
        {CATEGORIES.map((c) => (
          <button
            key={c}
            type="button"
            onClick={() => setActiveCategory(c)}
            className={`shrink-0 rounded-full px-3.5 py-1.5 text-xs font-bold ${
              activeCategory === c ? 'bg-mint text-white' : 'bg-gray-100 text-ink-soft'
            }`}
          >
            {CATEGORY_LABEL_VI[c]}
          </button>
        ))}
      </div>

      <div className="flex flex-col gap-2.5">
        {words.length === 0 && (
          <p className="mt-6 text-center text-sm text-ink-soft">Chưa có từ nào ở đây.</p>
        )}
        {words.map((w) => (
          <WordCard key={w.id} word={w} />
        ))}
      </div>
    </div>
  )
}
