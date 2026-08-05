import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Star, Users, Clock, Search } from 'lucide-react'
import { useData } from '../../contexts/DataContext.jsx'
import ProgressBar from '../../components/ui/ProgressBar.jsx'
import { softBg, textColor } from '../../utils/colorMaps.js'

export default function Courses() {
  const { courses } = useData()
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('Barchasi')

  const categories = ['Barchasi', ...new Set(courses.map((c) => c.category))]
  const filtered = courses.filter(
    (c) =>
      (category === 'Barchasi' || c.category === category) &&
      c.title.toLowerCase().includes(query.toLowerCase())
  )

  return (
    <div className="space-y-8">
      <div>
        <p className="eyebrow mb-1">Kutubxona</p>
        <h1 className="font-display text-2xl sm:text-3xl font-semibold">Video darslar</h1>
      </div>

      <div className="flex flex-col sm:flex-row gap-4 sm:items-center sm:justify-between">
        <div className="flex items-center gap-2 rounded-full border border-chalk-200 dark:border-white/10 bg-white dark:bg-ink-800 px-4 py-2.5 w-full sm:w-80">
          <Search size={16} className="text-ink-400" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Kurs qidirish..."
            className="w-full bg-transparent text-sm outline-none placeholder:text-ink-400"
          />
        </div>
        <div className="flex flex-wrap gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setCategory(cat)}
              className={`rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                category === cat
                  ? 'bg-signal-500 text-white'
                  : 'bg-white dark:bg-ink-800 border border-chalk-200 dark:border-white/10 text-ink-600 dark:text-chalk-300 hover:border-signal-500'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map((c) => (
          <Link key={c.id} to={`/app/courses/${c.id}`} className="card-surface overflow-hidden group hover:-translate-y-1.5 transition-transform duration-300">
            <div className={`h-32 flex items-center justify-center relative overflow-hidden ${softBg[c.color] || softBg.signal}`}>
              {c.image ? (
                <img src={c.image} alt={c.title} className="absolute inset-0 h-full w-full object-cover" />
              ) : (
                <span className={`font-display text-4xl font-bold ${textColor[c.color] || textColor.signal}`}>
                  {c.title.slice(0, 2).toUpperCase()}
                </span>
              )}
              <span className="absolute top-3 right-3 rounded-full bg-white/80 dark:bg-ink-900/80 px-2.5 py-1 text-[11px] font-mono-num font-medium">
                {c.level}
              </span>
            </div>
            <div className="p-5">
              <p className="text-xs text-signal-500 font-medium mb-1">{c.category}</p>
              <h3 className="font-display font-semibold group-hover:text-signal-500 transition-colors leading-snug">{c.title}</h3>
              <p className="text-xs text-ink-500 dark:text-chalk-400 mt-1">{c.instructor}</p>

              <div className="flex items-center gap-4 mt-4 text-xs text-ink-500 dark:text-chalk-400">
                <span className="flex items-center gap-1"><Star size={12} className="text-ember-500" fill="currentColor" /> {c.rating}</span>
                <span className="flex items-center gap-1"><Users size={12} /> {c.students.toLocaleString('en-US')}</span>
                <span className="flex items-center gap-1"><Clock size={12} /> {c.duration}</span>
              </div>

              {c.progress > 0 && (
                <div className="mt-4">
                  <ProgressBar value={c.progress} color={c.color} size="sm" showLabel />
                </div>
              )}
            </div>
          </Link>
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="card-surface p-12 text-center">
          <p className="text-ink-500 dark:text-chalk-400">Hech qanday kurs topilmadi. Boshqa so'z bilan qidirib ko'ring.</p>
        </div>
      )}
    </div>
  )
}
