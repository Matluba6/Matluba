import { useState } from 'react'
import { ClipboardCheck, Clock, CheckCircle2, GraduationCap, X } from 'lucide-react'
import { useData } from '../../contexts/DataContext.jsx'

const statusMeta = {
  pending: { label: 'Kutilmoqda', color: 'text-ember-600 dark:text-ember-400 bg-ember-500/10', icon: Clock },
  submitted: { label: 'Topshirilgan', color: 'text-signal-600 dark:text-signal-400 bg-signal-500/10', icon: CheckCircle2 },
  graded: { label: 'Baholangan', color: 'text-teal-600 dark:text-teal-400 bg-teal-500/10', icon: GraduationCap },
}

export default function AdminHomework() {
  const { homeworks, courses, gradeHomework } = useData()
  const [grading, setGrading] = useState(null)
  const [grade, setGrade] = useState('')

  const openGrading = (h) => {
    setGrading(h)
    setGrade(h.grade ?? '')
  }

  const submitGrade = (e) => {
    e.preventDefault()
    const value = Math.max(0, Math.min(100, Number(grade) || 0))
    gradeHomework(grading.id, value)
    setGrading(null)
  }

  return (
    <div className="space-y-8">
      <div>
        <p className="eyebrow mb-1">Vazifalar nazorati</p>
        <h1 className="font-display text-2xl sm:text-3xl font-semibold">Uy vazifalarini boshqarish</h1>
      </div>

      <div className="grid gap-4">
        {homeworks.map((h) => {
          const course = courses.find((c) => c.id === h.courseId)
          const meta = statusMeta[h.status]
          return (
            <div key={h.id} className="card-surface p-5 flex flex-col sm:flex-row sm:items-center gap-4">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-signal-500/10 text-signal-500">
                <ClipboardCheck size={19} />
              </span>
              <div className="flex-1 min-w-0">
                <h3 className="font-display font-semibold leading-snug">{h.title}</h3>
                <p className="text-xs text-ink-500 dark:text-chalk-400 mt-0.5">{course?.title} &middot; muddat: {h.deadline}</p>
              </div>
              <div className="flex items-center gap-3">
                {h.status === 'graded' && (
                  <span className="font-mono-num text-sm font-semibold text-teal-600 dark:text-teal-400">{h.grade}/100</span>
                )}
                <span className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium ${meta.color}`}>
                  <meta.icon size={13} /> {meta.label}
                </span>
                {h.status === 'submitted' && (
                  <button onClick={() => openGrading(h)} className="btn-secondary text-xs px-4 py-2">Baholash</button>
                )}
                {h.status === 'graded' && (
                  <button onClick={() => openGrading(h)} className="btn-secondary text-xs px-4 py-2">Qayta baholash</button>
                )}
              </div>
            </div>
          )
        })}
      </div>

      {grading && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-ink-950/60 backdrop-blur-sm" onClick={() => setGrading(null)}>
          <form
            onClick={(e) => e.stopPropagation()}
            onSubmit={submitGrade}
            className="w-full max-w-sm card-surface p-6 space-y-4"
          >
            <div className="flex items-center justify-between">
              <h2 className="font-display text-lg font-semibold">O'quvchini baholash</h2>
              <button type="button" onClick={() => setGrading(null)} className="p-1 text-ink-900/40 dark:text-chalk-100/40"><X size={20} /></button>
            </div>
            <p className="text-sm text-ink-500 dark:text-chalk-400">{grading.title}</p>
            <label className="block">
              <span className="text-xs font-medium text-ink-500 dark:text-chalk-400 mb-1.5 block">Baho (0–100)</span>
              <input
                autoFocus
                type="number"
                min="0"
                max="100"
                required
                value={grade}
                onChange={(e) => setGrade(e.target.value)}
                className="input"
                placeholder="Masalan: 85"
              />
            </label>
            <button type="submit" className="btn-primary w-full">Saqlash</button>
          </form>
        </div>
      )}
    </div>
  )
}
