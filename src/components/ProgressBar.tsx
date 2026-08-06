interface ProgressBarProps {
  percent: number
  className?: string
}

export default function ProgressBar({ percent, className = '' }: ProgressBarProps) {
  const clamped = Math.max(0, Math.min(100, percent))
  return (
    <div className={`h-[6px] w-full overflow-hidden rounded-full bg-[var(--color-hairline)] ${className}`}>
      <div
        className="h-full rounded-full bg-primary transition-all duration-500 ease-out"
        style={{ width: `${clamped}%` }}
      />
    </div>
  )
}
