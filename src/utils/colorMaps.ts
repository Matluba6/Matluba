// Tailwind's JIT scanner needs literal class strings in source files.
// Dynamic template strings like `bg-${color}-500/10` are invisible to it,
// so every "color" variant used dynamically must be looked up here instead.

export const softBg = {
  signal: 'bg-signal-500/10 text-signal-500',
  ember: 'bg-ember-500/10 text-ember-500',
  teal: 'bg-teal-500/10 text-teal-500',
}

export const solidBg = {
  signal: 'bg-signal-500',
  ember: 'bg-ember-500',
  teal: 'bg-teal-500',
}

export const textColor = {
  signal: 'text-signal-500',
  ember: 'text-ember-500',
  teal: 'text-teal-500',
}

export const ringColor = {
  signal: 'ring-signal-500/30',
  ember: 'ring-ember-500/30',
  teal: 'ring-teal-500/30',
}

export const borderColor = {
  signal: 'border-signal-500/30',
  ember: 'border-ember-500/30',
  teal: 'border-teal-500/30',
}
