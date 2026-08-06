import { Flame } from 'lucide-react'

interface StreakBadgeProps {
  count: number
}

export default function StreakBadge({ count }: StreakBadgeProps) {
  const active = count > 0
  return (
    <div
      className={`flex items-center gap-1 rounded-full px-2.5 py-1 text-[13px] font-semibold ${
        active ? 'bg-[var(--color-primary-dim)] text-primary' : 'bg-[var(--color-chip)] text-ink-faint'
      }`}
    >
      <Flame size={15} fill={active ? 'currentColor' : 'none'} strokeWidth={2} />
      <span>{count}</span>
    </div>
  )
}
