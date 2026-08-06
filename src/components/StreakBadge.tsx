import { Flame } from 'lucide-react'

interface StreakBadgeProps {
  count: number
}

export default function StreakBadge({ count }: StreakBadgeProps) {
  const active = count > 0
  return (
    <div
      className={`flex items-center gap-1 rounded-full px-2.5 py-1 text-sm font-bold ${
        active ? 'bg-coral-light text-coral-dark' : 'bg-gray-100 text-ink-soft'
      }`}
    >
      <Flame size={16} fill={active ? 'currentColor' : 'none'} strokeWidth={2.4} />
      <span>{count}</span>
    </div>
  )
}
