import { useEffect } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import TopBar from './TopBar'
import BottomNav from './BottomNav'
import { stopSpeaking } from '../lib/tts'

export default function Layout() {
  const { pathname } = useLocation()

  // Dừng phát âm bất cứ khi nào người dùng chuyển màn hình, để giọng đọc
  // không tiếp tục chạy ngầm sau khi đã rời khỏi trang.
  useEffect(() => {
    return () => stopSpeaking()
  }, [pathname])

  return (
    <div className="mx-auto flex min-h-screen max-w-md flex-col bg-parchment">
      <TopBar />
      <main className="flex-1 px-4 pb-24 pt-4">
        <Outlet />
      </main>
      <BottomNav />
    </div>
  )
}
