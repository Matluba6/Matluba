import { useState, useEffect } from 'react'
import { NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom'
import { Menu, X, LogOut, Sparkles } from 'lucide-react'
import ThemeToggle from '../ui/ThemeToggle.jsx'
import { useAuth } from '../../contexts/AuthContext.jsx'

export default function DashboardShell({ nav, brandLabel, accentClass = 'text-signal-500', panelLabel, homePath }) {
  const [open, setOpen] = useState(false)
  const location = useLocation()
  const navigate = useNavigate()
  const { user, logout } = useAuth()

  useEffect(() => setOpen(false), [location.pathname])

  const handleLogout = () => {
    logout()
    navigate('/')
  }

  return (
    <div className="min-h-screen bg-chalk-50 dark:bg-ink-900 transition-colors duration-300">
      {/* Mobile top bar */}
      <div className="sticky top-0 z-40 flex items-center justify-between border-b border-ink-900/5 dark:border-white/5 bg-chalk-50/90 dark:bg-ink-900/90 backdrop-blur px-4 py-3 lg:hidden">
        <button onClick={() => setOpen(true)} className="p-2 -ml-2" aria-label="Menyuni ochish">
          <Menu size={22} />
        </button>
        <span className="font-display font-semibold">{brandLabel}</span>
        <ThemeToggle />
      </div>

      <div className="flex">
        {/* Overlay for mobile */}
        {open && (
          <div
            className="fixed inset-0 z-40 bg-ink-950/50 backdrop-blur-sm lg:hidden"
            onClick={() => setOpen(false)}
          />
        )}

        {/* Sidebar */}
        <aside
          className={`fixed z-50 inset-y-0 left-0 w-72 shrink-0 border-r border-ink-900/5 dark:border-white/5 bg-white dark:bg-ink-800 flex flex-col transition-transform duration-300 lg:sticky lg:top-0 lg:h-screen lg:translate-x-0
          ${open ? 'translate-x-0' : '-translate-x-full'}`}
        >
          <div className="flex items-center justify-between px-6 py-6">
            <div className="flex items-center gap-2">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-signal-500/10">
                <Sparkles size={18} className={accentClass} />
              </div>
              <div>
                <p className="font-display font-semibold leading-none">Nova</p>
                <p className="text-[11px] text-ink-900/50 dark:text-chalk-100/40 leading-none mt-1">{panelLabel}</p>
              </div>
            </div>
            <button onClick={() => setOpen(false)} className="lg:hidden p-1" aria-label="Yopish">
              <X size={20} />
            </button>
          </div>

          <nav className="flex-1 overflow-y-auto px-4 py-2 space-y-1">
            {nav.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                className={({ isActive }) =>
                  `group flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-all duration-200 ${
                    isActive
                      ? 'bg-signal-500/10 text-signal-600 dark:text-signal-400'
                      : 'text-ink-900/60 dark:text-chalk-100/60 hover:bg-ink-900/5 dark:hover:bg-white/5 hover:text-ink-900 dark:hover:text-chalk-50'
                  }`
                }
              >
                <item.icon size={18} className="shrink-0" />
                <span>{item.label}</span>
              </NavLink>
            ))}
          </nav>

          <div className="p-4 border-t border-ink-900/5 dark:border-white/5">
            <div className="flex items-center gap-3 rounded-xl px-2 py-2">
              <img
                src={`https://api.dicebear.com/7.x/notionists/svg?seed=${user?.avatarSeed || 'guest'}`}
                alt=""
                className="h-9 w-9 rounded-full bg-signal-500/10"
              />
              <div className="min-w-0 flex-1">
                <p className="text-sm font-medium truncate">{user?.name}</p>
                <p className="text-xs text-ink-900/40 dark:text-chalk-100/40 truncate">{user?.level}</p>
              </div>
              <button onClick={handleLogout} aria-label="Chiqish" className="p-2 rounded-lg hover:bg-ink-900/5 dark:hover:bg-white/5 text-ink-900/50 dark:text-chalk-100/50">
                <LogOut size={16} />
              </button>
            </div>
          </div>
        </aside>

        {/* Main content */}
        <div className="flex-1 min-w-0">
          <div className="hidden lg:flex items-center justify-end gap-3 px-8 py-4 border-b border-ink-900/5 dark:border-white/5">
            <a href={homePath} className="text-sm text-ink-900/50 dark:text-chalk-100/50 hover:text-signal-500 transition-colors">Bosh sahifa</a>
            <ThemeToggle />
          </div>
          <main className="px-4 sm:px-6 lg:px-8 py-6 lg:py-8 max-w-7xl mx-auto w-full">
            <Outlet />
          </main>
        </div>
      </div>
    </div>
  )
}
