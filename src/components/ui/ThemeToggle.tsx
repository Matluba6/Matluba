import { Moon, Sun } from 'lucide-react'
import { useTheme } from '../../contexts/ThemeContext.jsx'

export default function ThemeToggle({ className = '' }) {
  const { theme, toggleTheme } = useTheme()
  return (
    <button
      onClick={toggleTheme}
      aria-label="Mavzuni almashtirish"
      className={`relative flex h-10 w-10 items-center justify-center rounded-full border border-ink-900/10 dark:border-white/10 bg-white dark:bg-ink-800 hover:border-signal-500 transition-colors duration-300 ${className}`}
    >
      <Sun size={18} className={`absolute transition-all duration-300 ${theme === 'dark' ? 'scale-0 rotate-90 opacity-0' : 'scale-100 rotate-0 opacity-100 text-ember-500'}`} />
      <Moon size={18} className={`absolute transition-all duration-300 ${theme === 'dark' ? 'scale-100 rotate-0 opacity-100 text-signal-400' : 'scale-0 -rotate-90 opacity-0'}`} />
    </button>
  )
}
