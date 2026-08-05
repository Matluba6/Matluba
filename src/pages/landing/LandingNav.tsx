import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Menu, X, ArrowUpRight } from 'lucide-react'
import Logo from '../../components/layout/Logo.jsx'
import ThemeToggle from '../../components/ui/ThemeToggle.jsx'

const LINKS = [
  { href: '#modules', label: 'Modullar' },
  { href: '#how', label: 'Qanday ishlaydi' },
  { href: '#pricing', label: 'Narxlar' },
]

export default function LandingNav() {
  const [open, setOpen] = useState(false)
  return (
    <header className="fixed top-0 inset-x-0 z-50">
      <div className="mx-auto mt-4 max-w-6xl px-4">
        <div className="glass flex items-center justify-between rounded-2xl px-4 sm:px-6 py-3 shadow-card">
          <Logo />
          <nav className="hidden md:flex items-center gap-8">
            {LINKS.map((l) => (
              <a key={l.href} href={l.href} className="text-sm font-medium text-ink-700 dark:text-chalk-200 hover:text-signal-500 dark:hover:text-signal-400 transition-colors">
                {l.label}
              </a>
            ))}
          </nav>
          <div className="flex items-center gap-2 sm:gap-3">
            <ThemeToggle className="hidden sm:flex" />
            <Link to="/login" className="hidden sm:block text-sm font-medium text-ink-700 dark:text-chalk-200 hover:text-signal-500 transition-colors px-3 py-2">
              Kirish
            </Link>
            <Link to="/register" className="btn-primary !px-5 !py-2.5 text-sm">
              Bepul boshlash <ArrowUpRight size={15} />
            </Link>
            <button className="md:hidden" onClick={() => setOpen((o) => !o)} aria-label="Menyu">
              {open ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
        {open && (
          <div className="glass mt-2 rounded-2xl p-4 md:hidden flex flex-col gap-1 shadow-card">
            {LINKS.map((l) => (
              <a key={l.href} href={l.href} onClick={() => setOpen(false)} className="rounded-lg px-3 py-2.5 text-sm font-medium text-ink-700 dark:text-chalk-200 hover:bg-signal-500/10">
                {l.label}
              </a>
            ))}
            <Link to="/login" onClick={() => setOpen(false)} className="rounded-lg px-3 py-2.5 text-sm font-medium text-ink-700 dark:text-chalk-200 hover:bg-signal-500/10">
              Kirish
            </Link>
          </div>
        )}
      </div>
    </header>
  )
}
