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
      <section className="rounded-2xl bg-gradient-to-br from-coral to-coral-dark p-5 text-white shadow-sm">
        <p className="text-sm font-medium opacity-90">Xin chào!</p>
        <h1 className="mt-0.5 text-xl font-extrabold">
          Sẵn sàng học tiếng Hàn du lịch hôm nay chưa?
        </h1>
        <div className="mt-4 flex items-center gap-2 rounded-full bg-white/15 px-3 py-1.5 w-fit">
          <Flame size={18} fill={progress.streak.count > 0 ? 'currentColor' : 'none'} />
          <span className="text-sm font-bold">
            Chuỗi {progress.streak.count} ngày liên tiếp
          </span>
        </div>
      </section>

      <section className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
        <div className="flex items-center justify-between">
          <h2 className="text-base font-bold text-ink">Nhiệm vụ hôm nay</h2>
          <span className="text-sm font-bold text-mint-dark">{mission.percent}%</span>
        </div>
        <ProgressBar percent={mission.percent} className="mt-2" />

        <ul className="mt-4 flex flex-col gap-2">
          {missionItems.map(({ to, icon: Icon, label, done, goal }) => {
            const complete = done >= goal
            return (
              <li key={to}>
                <Link
                  to={to}
                  className="flex items-center gap-3 rounded-xl bg-gray-50 p-3 active:scale-[0.98]"
                >
                  <div
                    className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full ${
                      complete ? 'bg-mint text-white' : 'bg-mint-light text-mint-dark'
                    }`}
                  >
                    <Icon size={18} />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-semibold text-ink">{label}</p>
                    <p className="text-xs text-ink-soft">
                      {done}/{goal} hoàn thành
                    </p>
                  </div>
                  <ChevronRight size={18} className="text-gray-300" />
                </Link>
              </li>
            )
          })}
        </ul>
      </section>

      <section className="grid grid-cols-3 gap-2 text-center">
        <div className="rounded-2xl border border-gray-100 bg-white p-3 shadow-sm">
          <p className="text-lg font-extrabold text-coral">
            {progress.practicedSentenceIds.length}
          </p>
          <p className="text-[11px] text-ink-soft">Câu đã học</p>
        </div>
        <div className="rounded-2xl border border-gray-100 bg-white p-3 shadow-sm">
          <p className="text-lg font-extrabold text-coral">{progress.memorizedWordIds.length}</p>
          <p className="text-[11px] text-ink-soft">Từ đã học</p>
        </div>
        <div className="rounded-2xl border border-gray-100 bg-white p-3 shadow-sm">
          <p className="text-lg font-extrabold text-coral">{progress.readStoryIds.length}</p>
          <p className="text-[11px] text-ink-soft">Câu chuyện</p>
        </div>
      </section>
    </div>
  )
}
