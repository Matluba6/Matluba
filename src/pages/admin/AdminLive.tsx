import { Radio, Calendar, Clock, Users, Plus } from 'lucide-react'
import { useData } from '../../contexts/DataContext.jsx'

export default function AdminLive() {
  const { liveLessons } = useData()

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between gap-4 flex-wrap">
        <div>
          <p className="eyebrow mb-1">Jonli efirlar</p>
          <h1 className="font-display text-2xl sm:text-3xl font-semibold">Jonli darslarni rejalashtirish</h1>
        </div>
        <button className="btn-primary text-sm px-5 py-2.5">
          <Plus size={16} /> Yangi dars
        </button>
      </div>

      <div className="grid gap-4">
        {liveLessons.map((l) => (
          <div key={l.id} className="card-surface p-5 flex flex-col sm:flex-row sm:items-center gap-4">
            <span className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${l.status === 'live' ? 'bg-ember-500/10 text-ember-500' : 'bg-signal-500/10 text-signal-500'}`}>
              <Radio size={19} className={l.status === 'live' ? 'animate-pulseSlow' : ''} />
            </span>
            <div className="flex-1 min-w-0">
              <h3 className="font-display font-semibold leading-snug">{l.title}</h3>
              <p className="text-xs text-ink-500 dark:text-chalk-400 mt-0.5">{l.instructor}</p>
            </div>
            <div className="flex flex-wrap items-center gap-4 text-xs text-ink-500 dark:text-chalk-400">
              <span className="flex items-center gap-1"><Calendar size={13} /> {l.date}</span>
              <span className="flex items-center gap-1"><Clock size={13} /> {l.time} &middot; {l.duration}</span>
              <span className="flex items-center gap-1"><Users size={13} /> {l.attendees}</span>
            </div>
            {l.status === 'live' ? (
              <span className="inline-flex items-center gap-1.5 rounded-full bg-ember-500/10 px-3 py-1.5 text-xs font-medium text-ember-600 dark:text-ember-400">
                <span className="h-1.5 w-1.5 rounded-full bg-ember-500 animate-pulseSlow" /> Efirda
              </span>
            ) : (
              <button className="btn-secondary text-xs px-4 py-2">Tahrirlash</button>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}
