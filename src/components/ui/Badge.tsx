const styles = {
  signal: 'bg-signal-500/10 text-signal-600 dark:text-signal-400',
  ember: 'bg-ember-500/10 text-ember-600 dark:text-ember-400',
  teal: 'bg-teal-500/10 text-teal-600 dark:text-teal-400',
  neutral: 'bg-ink-900/5 text-ink-700 dark:bg-white/10 dark:text-chalk-200',
}

export default function Badge({ children, color = 'neutral', className = '' }) {
  return (
    <span className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-medium font-mono-num ${styles[color] || styles.neutral} ${className}`}>
      {children}
    </span>
  )
}
