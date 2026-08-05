import { useState } from 'react'
import { Radio, Calendar, Clock, Users, Video, X } from 'lucide-react'
import { useData } from '../../contexts/DataContext.jsx'
import Badge from '../../components/ui/Badge.jsx'

export default function LiveLessons() {
  const { liveLessons } = useData()
  const [joined, setJoined] = useState(null)

  return (
    <div className="space-y-8">
      <div className="flex items-center gap-3">
        <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-signal-500/10 text-signal-500">
          <Radio size={20} />
        </span>
        <div>
          <p className="eyebrow">Jonli muloqot</p>
          <h1 className="font-display text-xl sm:text-2xl font-semibold">Jonli darslar</h1>
        </div>
      </div>

      <div className="grid sm:grid-cols-2 gap-5">
        {liveLessons.map((l) => (
          <div key={l.id} className="card-surface p-6 flex flex-col">
            <div className="flex items-center justify-between mb-4">
              {l.status === 'live' ? (
                <Badge color="ember"><span className="h-1.5 w-1.5 rounded-full bg-ember-500 animate-pulseSlow inline-block" /> Jonli efirda</Badge>
              ) : (
                <Badge color="signal">Tez orada</Badge>
              )}
              <span className="flex items-center gap-1 text-xs text-ink-500 dark:text-chalk-400">
                <Users size={12} /> {l.attendees}
              </span>
            </div>
            <h3 className="font-display font-semibold text-lg mb-1">{l.title}</h3>
            <p className="text-sm text-ink-500 dark:text-chalk-400 mb-4">{l.instructor}</p>
            <div className="flex items-center gap-4 text-xs text-ink-500 dark:text-chalk-400 mb-6">
              <span className="flex items-center gap-1"><Calendar size={12} /> {l.date}</span>
              <span className="flex items-center gap-1"><Clock size={12} /> {l.time} · {l.duration}</span>
            </div>
            <button
              onClick={() => setJoined(l)}
              className={`mt-auto inline-flex items-center justify-center gap-2 rounded-full py-3 text-sm font-display font-medium transition-all duration-300 hover:-translate-y-0.5 ${
                l.status === 'live' ? 'bg-ember-500 text-white hover:bg-ember-600' : 'border border-ink-900/10 dark:border-white/15 hover:border-signal-500 hover:text-signal-500'
              }`}
            >
              <Video size={15} /> {l.status === 'live' ? 'Darsga qo\'shilish' : 'Eslatma o\'rnatish'}
            </button>
          </div>
        ))}
      </div>

      {joined && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4" onClick={() => setJoined(null)}>
          <div className="card-surface max-w-md w-full p-8 text-center" onClick={(e) => e.stopPropagation()}>
            <button className="absolute top-4 right-4" onClick={() => setJoined(null)}><X size={18} /></button>
            <span className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-signal-500/10 text-signal-500">
              <Video size={24} />
            </span>
            <h3 className="font-display font-semibold text-lg mb-2">{joined.title}</h3>
            <p className="text-sm text-ink-500 dark:text-chalk-400">
              {joined.status === 'live'
                ? 'Bu demo rejimda — real platformada bu joyda video konferensiya oynasi ochiladi.'
                : 'Eslatma o\'rnatildi! Dars boshlanishidan 10 daqiqa oldin sizga xabar beramiz.'}
            </p>
            <button onClick={() => setJoined(null)} className="btn-primary w-full mt-6">Tushunarli</button>
          </div>
        </div>
      )}
    </div>
  )
}
