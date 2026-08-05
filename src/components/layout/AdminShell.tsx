import { useEffect, useRef, useState } from 'react'
import { NavLink, Outlet, useLocation, Link } from 'react-router-dom'
import gsap from 'gsap'
import {
  LayoutGrid, BookOpen, Users, HelpCircle, NotebookPen,
  Radio, LineChart, Menu, X, Bell, LogOut, ArrowLeft, ShieldCheck,
} from 'lucide-react'
import ThemeToggle from '../ui/ThemeToggle.jsx'
import { useAuth } from '../../contexts/AuthContext.jsx'

const NAV = [
  { to: '/admin', label: 'Umumiy ko\'rinish', icon: LayoutGrid, end: true },
  { to: '/admin/courses', label: 'Kurslar', icon: BookOpen },
  { to: '/admin/students', label: 'O\'quvchilar', icon: Users },
  { to: '/admin/quizzes', label: 'Testlar', icon: HelpCircle },
  { to: '/admin/homework', label: 'Uy vazifalari', icon: NotebookPen },
  { to: '/admin/live', label: 'Jonli darslar', icon: Radio },
  { to: '/admin/analytics', label: 'Tahlil va hisobotlar', icon: LineChart },
]

export default function AdminShell() {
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
    <div className="min-h-screen bg-chalk-100 dark:bg-ink-950 text-ink-900 dark:text-chalk-100 transition-colors duration-300">
      {open && (
        <div className="fixed inset-0 z-30 bg-black/50 lg:hidden" onClick={() => setOpen(false)} />
      )}

      <aside
        className={`fixed z-40 inset-y-0 left-0 w-72 bg-white dark:bg-ink-900 border-r border-chalk-200 dark:border-white/5 flex flex-col transition-transform duration-300 lg:translate-x-0 ${
          open ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="flex items-center justify-between px-6 py-5 border-b border-chalk-200 dark:border-white/5">
          <div className="flex items-center gap-2">
            <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-signal-500/15 text-signal-500 dark:text-signal-400">
              <ShieldCheck size={18} />
            </span>
            <div>
              <p className="font-display font-semibold leading-none">Nova Admin</p>
              <p className="text-[11px] text-ink-500 dark:text-chalk-400 font-mono-num mt-1">Boshqaruv konsoli</p>
            </div>
          </div>
          <button className="lg:hidden" onClick={() => setOpen(false)} aria-label="Yopish">
            <X size={20} />
          </button>
        </div>

        <nav className="flex-1 overflow-y-auto px-4 py-4 space-y-1">
          {NAV.map(({ to, label, icon: Icon, end }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              className={({ isActive }) =>
                `group flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition-all duration-200 ${
                  isActive
                    ? 'bg-signal-500/15 text-signal-600 dark:text-signal-400'
                    : 'text-ink-700 dark:text-chalk-300 hover:bg-ink-900/5 dark:hover:bg-white/5'
                }`
              }
            >
              <Icon size={18} />
              <span>{label}</span>
            </NavLink>
          ))}
        </nav>

        <div className="p-4 border-t border-chalk-200 dark:border-white/5 space-y-2">
          <Link to="/app" className="flex items-center gap-2 text-xs font-mono-num text-ink-500 dark:text-chalk-400 hover:text-signal-500 dark:hover:text-signal-400 transition-colors px-2">
            <ArrowLeft size={14} /> Talaba panelga qaytish
          </Link>
          <div className="flex items-center gap-3 rounded-xl bg-chalk-100 dark:bg-ink-800 p-3">
            <img
              src={`https://api.dicebear.com/9.x/notionists/svg?seed=${user?.avatarSeed}`}
              alt=""
              className="h-10 w-10 rounded-full bg-signal-500/20"
            />
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-semibold">{user?.name}</p>
              <p className="truncate text-xs text-ink-500 dark:text-chalk-400">Administrator</p>
            </div>
            <Link to="/" onClick={logout} aria-label="Chiqish" className="text-ink-400 dark:text-chalk-400 hover:text-ember-500 transition-colors">
              <LogOut size={17} />
            </Link>
          </div>
        </div>
      </aside>

      <div className="lg:pl-72">
        <header className="sticky top-0 z-20 flex items-center justify-between gap-4 border-b border-chalk-200 dark:border-white/5 bg-chalk-100/80 dark:bg-ink-950/80 backdrop-blur-md px-4 sm:px-8 py-4">
          <div className="flex items-center gap-3">
            <button className="lg:hidden" onClick={() => setOpen(true)} aria-label="Menyu">
              <Menu size={22} />
            </button>
            <p className="font-display text-sm text-ink-600 dark:text-chalk-300 hidden sm:block">
              Xush kelibsiz, <span className="text-ink-900 dark:text-white font-medium">{user?.name?.split(' ')[0]}</span>
            </p>
          </div>
          <div className="flex items-center gap-3">
            <button className="relative flex h-10 w-10 items-center justify-center rounded-full border border-chalk-200 dark:border-white/10 bg-white dark:bg-ink-800">
              <Bell size={17} />
              <span className="absolute top-2 right-2 h-1.5 w-1.5 rounded-full bg-ember-500" />
            </button>
            <ThemeToggle />
          </div>
        </header>

        <main ref={mainRef} className="px-4 sm:px-8 py-8 max-w-7xl mx-auto">
          <Outlet />
        </main>
      </div>
    </div>
  )
}
