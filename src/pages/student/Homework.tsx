import { useState } from 'react'
import { NotebookPen, Calendar, CheckCircle2, Clock, Award } from 'lucide-react'
import { useData } from '../../contexts/DataContext.jsx'
import Badge from '../../components/ui/Badge.jsx'

const STATUS_META = {
  pending: { label: 'Bajarilmagan', color: 'ember', icon: Clock },
  submitted: { label: 'Tekshirilmoqda', color: 'signal', icon: CheckCircle2 },
  graded: { label: 'Baholangan', color: 'teal', icon: Award },
}

export default function Homework() {
  const { homeworks, courses, submitHomework } = useData()
  const [filter, setFilter] = useState('all')

  const filtered = filter === 'all' ? homeworks : homeworks.filter((h) => h.status === filter)

  return (
    <div className="space-y-8">
      <div className="flex items-center gap-3">
        <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-teal-500/10 text-teal-500">
          <NotebookPen size={20} />
        </span>
        <div>
          <p className="eyebrow">Amaliyot</p>
          <h1 className="font-display text-xl sm:text-2xl font-semibold">Uy vazifalari</h1>
        </div>
      </div>

      <div className="flex flex-wrap gap-2">
        {['all', 'pending', 'submitted', 'graded'].map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`rounded-full px-4 py-2 text-sm font-medium transition-colors ${
              filter === f ? 'bg-signal-500 text-white' : 'bg-white dark:bg-ink-800 border border-chalk-200 dark:border-white/10 text-ink-600 dark:text-chalk-300 hover:border-signal-500'
            }`}
          >
            {f === 'all' ? 'Barchasi' : STATUS_META[f].label}
          </button>
        ))}
      </div>

      <div className="space-y-4">
        {filtered.map((h) => {
          const course = courses.find((c) => c.id === h.courseId)
          const meta = STATUS_META[h.status]
          return (
            <div key={h.id} className="card-surface p-6 flex flex-col sm:flex-row sm:items-center gap-4">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-2 flex-wrap">
                  <Badge color={meta.color}><meta.icon size={12} /> {meta.label}</Badge>
                  {h.status === 'graded' && <Badge color="neutral">{h.grade}/100</Badge>}
                  <span className="text-xs text-ink-400 dark:text-chalk-500">{course?.title}</span>
                </div>
                <h3 className="font-display font-semibold">{h.title}</h3>
                <p className="text-sm text-ink-500 dark:text-chalk-400 mt-1">{h.description}</p>
                <p className="flex items-center gap-1.5 text-xs text-ink-400 dark:text-chalk-500 mt-2">
                  <Calendar size={12} /> Muddat: {h.deadline}
                </p>
              </div>
              {h.status === 'pending' && (
                <button onClick={() => submitHomework(h.id)} className="btn-primary shrink-0 !py-2.5">
                  Topshirish
                </button>
              )}
            </div>
          )
        })}
      </div>
    </div>
  )
}
