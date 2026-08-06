import { NavLink } from 'react-router-dom'
import { Home, MessagesSquare, HelpCircle, BookMarked, ScrollText, User } from 'lucide-react'

const TABS = [
  { to: '/', label: 'Trang chủ', icon: Home, end: true },
  { to: '/hoc', label: 'Hội thoại', icon: MessagesSquare, end: false },
  { to: '/hoi-dap', label: 'Hỏi đáp', icon: HelpCircle, end: false },
  { to: '/tu-vung', label: 'Từ vựng', icon: BookMarked, end: false },
  { to: '/cau-chuyen', label: 'Câu chuyện', icon: ScrollText, end: false },
  { to: '/toi', label: 'Của tôi', icon: User, end: false },
]

export default function BottomNav() {
  return (
    <nav className="safe-bottom fixed inset-x-0 bottom-0 z-20 border-t border-gray-100 bg-white">
      <ul className="mx-auto flex max-w-md items-stretch justify-between px-1">
        {TABS.map(({ to, label, icon: Icon, end }) => (
          <li key={to} className="flex-1">
            <NavLink
              to={to}
              end={end}
              className={({ isActive }) =>
                `flex min-h-[56px] flex-col items-center justify-center gap-0.5 py-2 text-[10px] font-medium leading-none transition-colors ${
                  isActive ? 'text-coral' : 'text-ink-soft'
                }`
              }
            >
              <Icon size={20} strokeWidth={2.2} />
              <span>{label}</span>
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  )
}
