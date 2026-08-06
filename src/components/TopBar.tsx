import { useProgress } from '../state/ProgressContext'
import StreakBadge from './StreakBadge'
import ProgressBar from './ProgressBar'

export default function TopBar() {
  const { progress, mission } = useProgress()

  return (
    <header className="safe-top sticky top-0 z-10 border-b border-[var(--color-hairline)] bg-white/80 backdrop-blur-xl backdrop-saturate-150">
      <div className="mx-auto max-w-md px-4 pb-3 pt-3">
        <div className="flex items-center justify-between">
          <span className="text-[15px] font-semibold tracking-[-0.01em] text-ink">한국어 여행</span>
          <StreakBadge count={progress.streak.count} />
        </div>
        <div className="mt-2.5 flex items-center gap-2">
          <ProgressBar percent={mission.percent} className="flex-1" />
          <span className="whitespace-nowrap text-[11px] font-normal text-ink-soft">
            {mission.percent}%
          </span>
        </div>
      </div>
    </header>
  )
}
