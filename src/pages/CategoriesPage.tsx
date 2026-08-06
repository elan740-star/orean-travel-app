import { Link } from 'react-router-dom'
import { CATEGORIES, CATEGORY_LABEL_VI, CATEGORY_EMOJI, sentencesByCategory } from '../data'

export default function CategoriesPage() {
  return (
    <div className="flex flex-col gap-4">
      <h1 className="text-xl font-extrabold text-ink">Học hội thoại theo tình huống</h1>
      <div className="grid grid-cols-2 gap-3">
        {CATEGORIES.map((category) => (
          <Link
            key={category}
            to={`/hoc/${encodeURIComponent(category)}`}
            className="flex flex-col items-start gap-2 rounded-2xl border border-gray-100 bg-white p-4 shadow-sm active:scale-[0.97]"
          >
            <span className="text-3xl">{CATEGORY_EMOJI[category]}</span>
            <span className="text-sm font-bold text-ink">{CATEGORY_LABEL_VI[category]}</span>
            <span className="text-xs text-ink-soft">
              {sentencesByCategory(category).length} câu
            </span>
          </Link>
        ))}
      </div>
    </div>
  )
}
