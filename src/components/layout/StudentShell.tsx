import { useEffect, useRef, useState } from 'react'
import { NavLink, Outlet, useLocation, Link } from 'react-router-dom'
import gsap from 'gsap'
import {
  LayoutDashboard, BookOpen, Award, Bot, MessageCircle,
  NotebookPen, Radio, BarChart3, Menu, X, Bell, Search, LogOut, ChevronRight,
} from 'lucide-react'
import Logo from './Logo.jsx'
import ThemeToggle from '../ui/ThemeToggle.jsx'
import { useAuth } from '../../contexts/AuthContext.jsx'

const NAV = [
  { to: '/app', label: 'Boshqaruv paneli', icon: LayoutDashboard, end: true },
  { to: '/app/courses', label: 'Video darslar', icon: BookOpen },
  { to: '/app/homework', label: 'Uy vazifalari', icon: NotebookPen },
  { to: '/app/live', label: 'Jonli darslar', icon: Radio },
  { to: '/app/ai-teacher', label: 'AI O\'qituvchi', icon: Bot },
  { to: '/app/ai-chat', label: 'AI Chat', icon: MessageCircle },
  { to: '/app/certificates', label: 'Sertifikatlar', icon: Award },
  { to: '/app/analytics', label: 'Progress tahlili', icon: BarChart3 },
]

export default function StudentShell() {
  const [open, setOpen] = useState(false)
  const { user, logout } = useAuth()
  const location = useLocation()
  const mainRef = useRef(null)

  useEffect(() => {
    setOpen(false)
    if (mainRef.current) {
      gsap.fromTo(
        mainRef.current,
        { opacity: 0, y: 14 },
        { opacity: 1, y: 0, duration: 0.5, ease: 'power3.out' }
      )
    }
  }, [location.pathname])

  return (
    <div className="min-h-screen bg-chalk-50 dark:bg-ink-900 text-ink-900 dark:text-chalk-100 transition-colors duration-300">
      {/* Mobile overlay */}
      {open && (
        <div
          className="fixed inset-0 z-30 bg-black/40 lg:hidden"
          onClick={() => setOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed z-40 inset-y-0 left-0 w-72 bg-white dark:bg-ink-800 border-r border-chalk-200 dark:border-white/5 flex flex-col transition-transform duration-300 lg:translate-x-0 ${
          open ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="flex items-center justify-between px-6 py-5">
          <Logo />
          <button className="lg:hidden" onClick={() => setOpen(false)} aria-label="Yopish">
            <X size={20} />
          </button>
        </div>

        <nav className="flex-1 overflow-y-auto px-4 py-2 space-y-1">
          {NAV.map(({ to, label, icon: Icon, end }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              className={({ isActive }) =>
                `group flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition-all duration-200 ${
                  isActive
                    ? 'bg-signal-500/10 text-signal-600 dark:text-signal-400'
                    : 'text-ink-700 dark:text-chalk-300 hover:bg-ink-900/5 dark:hover:bg-white/5'
                }`
              }
            >
              <Icon size={18} />
              <span>{label}</span>
            </NavLink>
          ))}
        </nav>

        <div className="p-4 border-t border-chalk-200 dark:border-white/5">
          <div className="flex items-center gap-3 rounded-xl bg-chalk-100 dark:bg-ink-700/60 p-3">
            <img
              src={`https://api.dicebear.com/9.x/notionists/svg?seed=${user?.avatarSeed}`}
              alt=""
              className="h-10 w-10 rounded-full bg-signal-500/20"
            />
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-semibold">{user?.name}</p>
              <p className="truncate text-xs text-ink-500 dark:text-chalk-400">{user?.level}</p>
            </div>
            <Link to="/" onClick={logout} aria-label="Chiqish" className="text-ink-400 hover:text-ember-500 transition-colors">
              <LogOut size={17} />
            </Link>
          </div>
        </div>
      </aside>

      {/* Main column */}
      <div className="lg:pl-72">
        <header className="sticky top-0 z-20 flex items-center justify-between gap-4 border-b border-chalk-200 dark:border-white/5 bg-chalk-50/80 dark:bg-ink-900/80 backdrop-blur-md px-4 sm:px-8 py-4">
          <div className="flex items-center gap-3">
            <button className="lg:hidden" onClick={() => setOpen(true)} aria-label="Menyu">
              <Menu size={22} />
            </button>
            <div className="hidden sm:flex items-center gap-2 rounded-full border border-chalk-200 dark:border-white/10 bg-white dark:bg-ink-800 px-4 py-2 w-72">
              <Search size={16} className="text-ink-400" />
              <input
                placeholder="Qidirish..."
                className="w-full bg-transparent text-sm outline-none placeholder:text-ink-400"
              />
            </div>
          </div>
          <div className="flex items-center gap-3">
            <button className="relative flex h-10 w-10 items-center justify-center rounded-full border border-chalk-200 dark:border-white/10 bg-white dark:bg-ink-800">
              <Bell size={17} />
              <span className="absolute top-2 right-2 h-1.5 w-1.5 rounded-full bg-ember-500" />
            </button>
            <ThemeToggle />
            <Link to="/admin" className="hidden md:flex items-center gap-1 text-xs font-mono-num text-ink-500 dark:text-chalk-400 hover:text-signal-500 transition-colors">
              Admin panel <ChevronRight size={13} />
            </Link>
          </div>
        </header>

        <main ref={mainRef} className="px-4 sm:px-8 py-8 max-w-7xl mx-auto">
          <Outlet />
        </main>
      </div>
    </div>
  )
}
