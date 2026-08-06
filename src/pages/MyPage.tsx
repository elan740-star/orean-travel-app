import { useState } from 'react'
import { Flame, BookMarked, MessagesSquare, ScrollText, Heart, Trash2, Info } from 'lucide-react'
import { useProgress } from '../state/ProgressContext'

export default function MyPage() {
  const { progress, reset } = useProgress()
  const [confirming, setConfirming] = useState(false)

  const stats = [
    { icon: MessagesSquare, label: 'Câu đã học', value: progress.practicedSentenceIds.length },
    { icon: BookMarked, label: 'Từ đã học', value: progress.memorizedWordIds.length },
    { icon: ScrollText, label: 'Câu chuyện đã đọc', value: progress.readStoryIds.length },
    { icon: Heart, label: 'Từ yêu thích', value: progress.favoriteWordIds.length },
  ]

  return (
    <div className="flex flex-col gap-4">
      <h1 className="text-xl font-extrabold text-ink">Của tôi</h1>

      <section className="flex items-center gap-3 rounded-2xl bg-gradient-to-br from-coral to-coral-dark p-4 text-white shadow-sm">
        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-white/20">
          <Flame size={26} fill={progress.streak.count > 0 ? 'currentColor' : 'none'} />
        </div>
        <div>
          <p className="text-lg font-extrabold">{progress.streak.count} ngày liên tiếp</p>
          <p className="text-xs opacity-90">Cố gắng học mỗi ngày để giữ chuỗi nhé!</p>
        </div>
      </section>

      <section className="grid grid-cols-2 gap-3">
        {stats.map(({ icon: Icon, label, value }) => (
          <div
            key={label}
            className="flex flex-col items-start gap-2 rounded-2xl border border-gray-100 bg-white p-4 shadow-sm"
          >
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-mint-light text-mint-dark">
              <Icon size={18} />
            </div>
            <p className="text-xl font-extrabold text-ink">{value}</p>
            <p className="text-xs text-ink-soft">{label}</p>
          </div>
        ))}
      </section>

      <section className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
        <div className="flex items-start gap-2 text-ink-soft">
          <Info size={16} className="mt-0.5 shrink-0" />
          <p className="text-xs leading-relaxed">
            Toàn bộ tiến độ, chuỗi ngày học và mục yêu thích được lưu trên chính thiết bị này
            (không có tài khoản hay máy chủ). Nếu xoá dữ liệu trình duyệt, tiến độ sẽ bị mất.
          </p>
        </div>
      </section>

      <section className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
        <h2 className="text-sm font-bold text-ink">Cài đặt</h2>
        {!confirming ? (
          <button
            type="button"
            onClick={() => setConfirming(true)}
            className="mt-3 flex h-11 w-full items-center justify-center gap-2 rounded-full bg-gray-100 text-sm font-bold text-ink-soft active:scale-95"
          >
            <Trash2 size={16} />
            Đặt lại toàn bộ tiến độ
          </button>
        ) : (
          <div className="mt-3 flex flex-col gap-2">
            <p className="text-xs text-coral-dark">
              Bạn chắc chắn muốn xoá toàn bộ tiến độ học tập chứ? Hành động này không thể hoàn tác.
            </p>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => setConfirming(false)}
                className="h-10 flex-1 rounded-full bg-gray-100 text-sm font-bold text-ink-soft active:scale-95"
              >
                Huỷ
              </button>
              <button
                type="button"
                onClick={() => {
                  reset()
                  setConfirming(false)
                }}
                className="h-10 flex-1 rounded-full bg-coral text-sm font-bold text-white active:scale-95"
              >
                Xác nhận xoá
              </button>
            </div>
          </div>
        )}
      </section>
    </div>
  )
}
