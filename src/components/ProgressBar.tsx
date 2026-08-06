interface ProgressBarProps {
  percent: number
  className?: string
}

export default function ProgressBar({ percent, className = '' }: ProgressBarProps) {
  const clamped = Math.max(0, Math.min(100, percent))
  return (
    <div className={`h-2.5 w-full overflow-hidden rounded-full bg-mint-light ${className}`}>
      <div
        className="h-full rounded-full bg-mint transition-all duration-500 ease-out"
        style={{ width: `${clamped}%` }}
      />
    </div>
  )
}
