import { Link } from 'react-router-dom'

export default function Logo({ to = '/', className = '' }) {
  return (
    <Link to={to} className={`group flex items-center gap-2 ${className}`}>
      <svg width="30" height="30" viewBox="0 0 64 64" className="shrink-0">
        <rect width="64" height="64" rx="16" className="fill-ink-900 dark:fill-white/10" />
        <circle cx="20" cy="24" r="5" fill="#7B61FF" />
        <circle cx="44" cy="20" r="4" fill="#FF7A45" />
        <circle cx="46" cy="44" r="5" fill="#2DD4BF" />
        <circle cx="22" cy="44" r="3.5" fill="#9284FF" />
        <path d="M20 24 L44 20 M20 24 L46 44 M20 24 L22 44 M44 20 L46 44" stroke="#F7F6F3" strokeWidth="1.4" opacity="0.6" />
      </svg>
      <span className="font-display text-lg font-semibold tracking-tight">
        Nova<span className="text-signal-500">.</span>
      </span>
    </Link>
  )
}
