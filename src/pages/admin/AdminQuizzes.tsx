import { HelpCircle, CheckCircle2, Users2, Plus, X, Trash2 } from 'lucide-react'
import { useData } from '../../contexts/DataContext.jsx'
import { useState } from 'react'

const emptyQuestion = () => ({
  id: `tmp${Date.now()}${Math.random().toString(36).slice(2, 6)}`,
  text: '',
  options: ['', '', '', ''],
  answer: 0,
})

export default function AdminQuizzes() {
  const { quizzes, courses, addQuiz, deleteQuiz } = useData()
  const [open, setOpen] = useState(false)
  const [title, setTitle] = useState('')
  const [courseId, setCourseId] = useState('')
  const [questions, setQuestions] = useState([emptyQuestion()])

  const resetForm = () => {
    setTitle('')
    setCourseId(courses[0]?.id || '')
    setQuestions([emptyQuestion()])
  }

  const openModal = () => {
    resetForm()
    setOpen(true)
  }

  const updateQuestion = (qid, updates) => {
    setQuestions((prev) => prev.map((q) => (q.id === qid ? { ...q, ...updates } : q)))
  }

  const updateOption = (qid, index, val) => {
    setQuestions((prev) =>
      prev.map((q) => {
        if (q.id !== qid) return q
        const options = [...q.options]
        options[index] = val
        return { ...q, options }
      })
    )
  }

  const addQuestion = () => setQuestions((prev) => [...prev, emptyQuestion()])
  const removeQuestion = (qid) => setQuestions((prev) => prev.filter((q) => q.id !== qid))

  const submit = (e) => {
    e.preventDefault()
    if (!title.trim()) return
    const cleanQuestions = questions
      .filter((q) => q.text.trim())
      .map((q, i) => ({
        id: `q${Date.now()}-${i}`,
        text: q.text,
        options: q.options.map((o) => o || '—'),
        answer: q.answer,
      }))
    if (cleanQuestions.length === 0) return
    addQuiz({ title, courseId: courseId || undefined, questions: cleanQuestions })
    setOpen(false)
  }

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between gap-4 flex-wrap">
        <div>
          <p className="eyebrow mb-1">Bilim tekshiruvi</p>
          <h1 className="font-display text-2xl sm:text-3xl font-semibold">Testlarni boshqarish</h1>
        </div>
        <button onClick={openModal} className="btn-primary text-sm px-5 py-2.5">
          <Plus size={16} /> Yangi test
        </button>
      </div>

      <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-5">
        {quizzes.map((q) => {
          const course = courses.find((c) => c.id === q.courseId)
          return (
            <div key={q.id} className="card-surface p-5">
              <div className="flex items-start justify-between mb-4">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-signal-500/10 text-signal-500">
                  <HelpCircle size={18} />
                </span>
                <button
                  onClick={() => deleteQuiz(q.id)}
                  className="p-2 rounded-lg text-ink-900/30 hover:text-ember-500 hover:bg-ember-500/10 dark:text-chalk-100/30 transition-colors"
                  aria-label="Testni o'chirish"
                >
                  <Trash2 size={15} />
                </button>
              </div>
              <h3 className="font-display font-semibold leading-snug mb-1">{q.title}</h3>
              <p className="text-xs text-ink-500 dark:text-chalk-400 mb-4">{course?.title || 'Umumiy kurs'}</p>
              <div className="flex items-center justify-between text-xs text-ink-500 dark:text-chalk-400 pt-3 border-t border-chalk-200 dark:border-white/5">
                <span className="flex items-center gap-1"><CheckCircle2 size={13} /> {q.questions.length} savol</span>
                <span className="flex items-center gap-1"><Users2 size={13} /> {(120 + q.questions.length * 34)} urinish</span>
              </div>
            </div>
          )
        })}

        <button
          onClick={openModal}
          className="card-surface p-5 border-dashed border-2 border-ink-900/10 dark:border-white/10 flex flex-col items-center justify-center gap-2 text-ink-900/40 dark:text-chalk-100/40 hover:border-signal-500 hover:text-signal-500 transition-colors min-h-[180px]"
        >
          <Plus size={22} />
          <span className="text-sm font-medium">Yangi test yaratish</span>
        </button>
      </div>

      {open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-ink-950/60 backdrop-blur-sm" onClick={() => setOpen(false)}>
          <form
            onClick={(e) => e.stopPropagation()}
            onSubmit={submit}
            className="w-full max-w-2xl card-surface p-6 space-y-5 max-h-[90vh] overflow-y-auto"
          >
            <div className="flex items-center justify-between">
              <h2 className="font-display text-lg font-semibold">Yangi test yaratish</h2>
              <button type="button" onClick={() => setOpen(false)} className="p-1 text-ink-900/40 dark:text-chalk-100/40"><X size={20} /></button>
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              <label className="block">
                <span className="text-xs font-medium text-ink-500 dark:text-chalk-400 mb-1.5 block">Test nomi</span>
                <input required value={title} onChange={(e) => setTitle(e.target.value)} className="input" placeholder="Masalan: Python asoslari — bilim tekshiruvi" />
              </label>
              <label className="block">
                <span className="text-xs font-medium text-ink-500 dark:text-chalk-400 mb-1.5 block">Kurs</span>
                <select value={courseId} onChange={(e) => setCourseId(e.target.value)} className="input">
                  <option value="">Umumiy (kursga bog'liq emas)</option>
                  {courses.map((c) => (
                    <option key={c.id} value={c.id}>{c.title}</option>
                  ))}
                </select>
              </label>
            </div>

            <div className="space-y-4">
              {questions.map((q, qi) => (
                <div key={q.id} className="rounded-xl border border-chalk-200 dark:border-white/10 p-4 space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-mono-num text-ink-500 dark:text-chalk-400">Savol {qi + 1}</span>
                    {questions.length > 1 && (
                      <button type="button" onClick={() => removeQuestion(q.id)} className="p-1.5 rounded-lg text-ink-900/30 hover:text-ember-500 hover:bg-ember-500/10 dark:text-chalk-100/30">
                        <Trash2 size={14} />
                      </button>
                    )}
                  </div>
                  <input
                    value={q.text}
                    onChange={(e) => updateQuestion(q.id, { text: e.target.value })}
                    className="input"
                    placeholder="Savol matnini kiriting"
                  />
                  <div className="grid sm:grid-cols-2 gap-2">
                    {q.options.map((opt, oi) => (
                      <label key={oi} className={`flex items-center gap-2 rounded-lg border px-3 py-2 text-sm cursor-pointer transition-colors ${q.answer === oi ? 'border-signal-500 bg-signal-500/5' : 'border-chalk-200 dark:border-white/10'}`}>
                        <input
                          type="radio"
                          name={`answer-${q.id}`}
                          checked={q.answer === oi}
                          onChange={() => updateQuestion(q.id, { answer: oi })}
                          className="shrink-0"
                        />
                        <input
                          value={opt}
                          onChange={(e) => updateOption(q.id, oi, e.target.value)}
                          className="flex-1 bg-transparent outline-none min-w-0"
                          placeholder={`Variant ${oi + 1}`}
                        />
                      </label>
                    ))}
                  </div>
                  <p className="text-[11px] text-ink-500 dark:text-chalk-400">To'g'ri javob variantini tanlash uchun radio tugmani bosing.</p>
                </div>
              ))}
            </div>

            <button type="button" onClick={addQuestion} className="btn-secondary text-sm w-full">
              <Plus size={15} /> Savol qo'shish
            </button>

            <button type="submit" className="btn-primary w-full">Testni yaratish</button>
          </form>
        </div>
      )}
    </div>
  )
}
