import { Link } from 'react-router-dom'
import { MessagesSquare, BookMarked, ScrollText, Flame, ChevronRight } from 'lucide-react'
import { useProgress } from '../state/ProgressContext'
import ProgressBar from '../components/ProgressBar'
import { DAILY_GOAL } from '../types'

export default function HomePage() {
  const { progress, mission } = useProgress()

  const missionItems = [
    {
      to: '/hoc',
      icon: MessagesSquare,
      label: 'Học câu giao tiếp',
      done: mission.sentences,
      goal: DAILY_GOAL.sentences,
    },
    {
      to: '/tu-vung',
      icon: BookMarked,
      label: 'Học từ vựng mới',
      done: mission.words,
      goal: DAILY_GOAL.words,
    },
    {
      to: '/cau-chuyen',
      icon: ScrollText,
      label: 'Đọc một câu chuyện',
      done: mission.stories,
      goal: DAILY_GOAL.stories,
    },
  ]

  return (
    <div className="flex flex-col gap-5">
      <section className="rounded-[18px] bg-tile p-5 text-white">
        <p className="text-[13px] font-normal text-white/60">Xin chào!</p>
        <h1 className="mt-0.5 text-[22px] font-semibold leading-tight tracking-[-0.02em]">
          Sẵn sàng học tiếng Hàn du lịch hôm nay chưa?
        </h1>
        <div className="mt-4 flex w-fit items-center gap-2 rounded-full bg-white/10 px-3 py-1.5">
          <Flame
            size={16}
            className="text-primary-on-dark"
            fill={progress.streak.count > 0 ? 'currentColor' : 'none'}
          />
          <span className="text-[13px] font-medium">
            Chuỗi {progress.streak.count} ngày liên tiếp
          </span>
        </div>
      </section>

      <section className="rounded-[18px] border border-[var(--color-hairline)] bg-white p-4">
        <div className="flex items-center justify-between">
          <h2 className="text-[15px] font-semibold tracking-[-0.01em] text-ink">
            Nhiệm vụ hôm nay
          </h2>
          <span className="text-[13px] font-semibold text-primary">{mission.percent}%</span>
        </div>
        <ProgressBar percent={mission.percent} className="mt-2.5" />

        <ul className="mt-4 flex flex-col gap-2">
          {missionItems.map(({ to, icon: Icon, label, done, goal }) => {
            const complete = done >= goal
            return (
              <li key={to}>
                <Link
                  to={to}
                  className="flex items-center gap-3 rounded-[11px] bg-parchment p-3 active:scale-[0.98]"
                >
                  <div
                    className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full ${
                      complete ? 'bg-primary text-white' : 'bg-[var(--color-chip)] text-ink'
                    }`}
                  >
                    <Icon size={17} strokeWidth={1.8} />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-[14px] font-medium text-ink">{label}</p>
                    <p className="text-[12px] text-ink-soft">
                      {done}/{goal} hoàn thành
                    </p>
                  </div>
                  <ChevronRight size={17} className="text-ink-faint" />
                </Link>
              </li>
            )
          })}
        </ul>
      </section>

      <section className="grid grid-cols-3 gap-2 text-center">
        <div className="rounded-[14px] border border-[var(--color-hairline)] bg-white p-3">
          <p className="text-[19px] font-semibold text-primary">
            {progress.practicedSentenceIds.length}
          </p>
          <p className="text-[11px] text-ink-soft">Câu đã học</p>
        </div>
        <div className="rounded-[14px] border border-[var(--color-hairline)] bg-white p-3">
          <p className="text-[19px] font-semibold text-primary">
            {progress.memorizedWordIds.length}
          </p>
          <p className="text-[11px] text-ink-soft">Từ đã học</p>
        </div>
        <div className="rounded-[14px] border border-[var(--color-hairline)] bg-white p-3">
          <p className="text-[19px] font-semibold text-primary">{progress.readStoryIds.length}</p>
          <p className="text-[11px] text-ink-soft">Câu chuyện</p>
        </div>
      </section>
    </div>
  )
}
