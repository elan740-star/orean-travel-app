import { useParams, Link, Navigate } from 'react-router-dom'
import { ChevronLeft } from 'lucide-react'
import { CATEGORY_LABEL_VI, sentencesByCategory } from '../data'
import type { Category } from '../types'
import SentenceCard from '../components/SentenceCard'

export default function CategoryDetailPage() {
  const { category } = useParams<{ category: string }>()
  const decoded = category ? (decodeURIComponent(category) as Category) : undefined

  if (!decoded || !(decoded in CATEGORY_LABEL_VI)) {
    return <Navigate to="/hoc" replace />
  }

  const sentences = sentencesByCategory(decoded)

  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center gap-2">
        <Link
          to="/hoc"
          aria-label="Quay lại"
          className="flex h-9 w-9 items-center justify-center rounded-full bg-[var(--color-chip)] text-ink"
        >
          <ChevronLeft size={19} strokeWidth={2} />
        </Link>
        <h1 className="text-[18px] font-semibold tracking-[-0.01em] text-ink">
          {CATEGORY_LABEL_VI[decoded]}
        </h1>
      </div>

      <div className="flex flex-col gap-3">
        {sentences.map((s) => (
          <SentenceCard key={s.id} sentence={s} />
        ))}
      </div>
    </div>
  )
}
