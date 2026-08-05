const colorMap = {
  signal: 'bg-signal-500',
  ember: 'bg-ember-500',
  teal: 'bg-teal-500',
}

export default function ProgressBar({ value = 0, color = 'signal', size = 'md', showLabel = false }) {
  const height = size === 'sm' ? 'h-1.5' : size === 'lg' ? 'h-3' : 'h-2'
  return (
    <div className="w-full">
      <div className={`w-full ${height} rounded-full bg-ink-900/8 dark:bg-white/8 overflow-hidden`}>
        <div
          className={`${height} ${colorMap[color] || colorMap.signal} rounded-full transition-all duration-700 ease-out`}
          style={{ width: `${Math.min(100, Math.max(0, value))}%` }}
        />
      </div>
      {showLabel && (
        <div className="mt-1 flex justify-between text-xs font-mono-num text-ink-500 dark:text-chalk-300">
          <span>{value}%</span>
        </div>
      )}
    </div>
  )
}
