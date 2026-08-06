import { Link } from 'react-router-dom'
import { CATEGORIES, CATEGORY_LABEL_VI, CATEGORY_EMOJI, sentencesByCategory } from '../data'

export default function CategoriesPage() {
  return (
    <div className="flex flex-col gap-4">
      <h1 className="text-[22px] font-semibold tracking-[-0.02em] text-ink">
        Học hội thoại theo tình huống
      </h1>
      <div className="grid grid-cols-2 gap-3">
        {CATEGORIES.map((category) => (
          <Link
            key={category}
            to={`/hoc/${encodeURIComponent(category)}`}
            className="flex flex-col items-start gap-2 rounded-[18px] border border-[var(--color-hairline)] bg-white p-4 active:scale-[0.97]"
          >
            <span className="text-2xl">{CATEGORY_EMOJI[category]}</span>
            <span className="text-[14px] font-medium text-ink">{CATEGORY_LABEL_VI[category]}</span>
            <span className="text-[12px] text-ink-soft">
              {sentencesByCategory(category).length} câu
            </span>
          </Link>
        ))}
      </div>
    </div>
  )
}
