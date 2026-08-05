import { useState } from 'react'
import { Plus, Trash2, Star, Users, X, Pencil, ListVideo, Check, GripVertical } from 'lucide-react'
import { useData } from '../../contexts/DataContext.jsx'
import { softBg } from '../../utils/colorMaps.js'
import Badge from '../../components/ui/Badge.jsx'

const EMPTY_FORM = { title: '', category: '', instructor: '', level: 'Boshlang\'ich', duration: '', lessons: 10, image: '' }

export default function AdminCourses() {
  const { courses, addCourse, editCourse, deleteCourse } = useData()
  const [open, setOpen] = useState(false)
  const [editingId, setEditingId] = useState(null)
  const [form, setForm] = useState(EMPTY_FORM)
  const [lessonsCourseId, setLessonsCourseId] = useState(null)

  const openCreate = () => {
    setEditingId(null)
    setForm(EMPTY_FORM)
    setOpen(true)
  }

  const openEdit = (c) => {
    setEditingId(c.id)
    setForm({
      title: c.title,
      category: c.category,
      instructor: c.instructor,
      level: c.level,
      duration: c.duration,
      lessons: c.lessons,
      image: c.image || '',
    })
    setOpen(true)
  }

  const submit = (e) => {
    e.preventDefault()
    if (!form.title.trim()) return
    const payload = { ...form, lessons: Number(form.lessons) || 10 }
    if (editingId) {
      editCourse(editingId, payload)
    } else {
      addCourse(payload)
    }
    setForm(EMPTY_FORM)
    setEditingId(null)
    setOpen(false)
  }

  const lessonsCourse = courses.find((c) => c.id === lessonsCourseId)

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between gap-4 flex-wrap">
        <div>
          <p className="eyebrow mb-1">Kurslar katalogi</p>
          <h1 className="font-display text-2xl sm:text-3xl font-semibold">Kurslarni boshqarish</h1>
        </div>
        <button onClick={openCreate} className="btn-primary text-sm px-5 py-2.5">
          <Plus size={16} /> Yangi kurs
        </button>
      </div>

      <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-5">
        {courses.map((c) => (
          <div key={c.id} className="card-surface overflow-hidden flex flex-col">
            {c.image ? (
              <div className="h-28 w-full overflow-hidden">
                <img src={c.image} alt={c.title} className="h-full w-full object-cover" />
              </div>
            ) : (
              <div className={`h-28 w-full flex items-center justify-center ${softBg[c.color] || softBg.signal}`}>
                <span className="font-display text-2xl font-bold opacity-60">{c.title.charAt(0)}</span>
              </div>
            )}
            <div className="p-5 flex flex-col flex-1">
              <div className="flex items-start justify-between mb-3 gap-2">
                <h3 className="font-display font-semibold leading-snug">{c.title}</h3>
                <div className="flex items-center gap-1 shrink-0">
                  <button
                    onClick={() => setLessonsCourseId(c.id)}
                    className="p-2 rounded-lg text-ink-900/40 hover:text-signal-500 hover:bg-signal-500/10 dark:text-chalk-100/40 transition-colors"
                    aria-label="Darslarni boshqarish"
                    title="Darslarni boshqarish"
                  >
                    <ListVideo size={16} />
                  </button>
                  <button
                    onClick={() => openEdit(c)}
                    className="p-2 rounded-lg text-ink-900/40 hover:text-signal-500 hover:bg-signal-500/10 dark:text-chalk-100/40 transition-colors"
                    aria-label="Tahrirlash"
                    title="Tahrirlash"
                  >
                    <Pencil size={16} />
                  </button>
                  <button
                    onClick={() => deleteCourse(c.id)}
                    className="p-2 rounded-lg text-ink-900/30 hover:text-ember-500 hover:bg-ember-500/10 dark:text-chalk-100/30 transition-colors"
                    aria-label="Kursni o'chirish"
                    title="O'chirish"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              </div>
              <p className="text-xs text-ink-500 dark:text-chalk-400 mb-3">{c.instructor} &middot; {c.category}</p>
              <div className="mt-auto flex items-center justify-between text-xs text-ink-500 dark:text-chalk-400 pt-3 border-t border-chalk-200 dark:border-white/5">
                <span className="flex items-center gap-1"><Star size={13} className="text-ember-500 fill-ember-500" /> {c.rating || '—'}</span>
                <span className="flex items-center gap-1"><Users size={13} /> {c.students.toLocaleString('en-US')}</span>
                <Badge color={c.color}>{c.curriculum?.length ?? c.lessons} dars</Badge>
              </div>
            </div>
          </div>
        ))}
      </div>

      {open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-ink-950/60 backdrop-blur-sm" onClick={() => setOpen(false)}>
          <form
            onClick={(e) => e.stopPropagation()}
            onSubmit={submit}
            className="w-full max-w-lg card-surface p-6 space-y-4 max-h-[90vh] overflow-y-auto"
          >
            <div className="flex items-center justify-between">
              <h2 className="font-display text-lg font-semibold">{editingId ? "Kursni tahrirlash" : "Yangi kurs qo'shish"}</h2>
              <button type="button" onClick={() => setOpen(false)} className="p-1 text-ink-900/40 dark:text-chalk-100/40"><X size={20} /></button>
            </div>
            <Field label="Kurs nomi">
              <input required value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} className="input" placeholder="Masalan: Python dasturlash asoslari" />
            </Field>
            <Field label="Rasm (URL manzili)">
              <input value={form.image} onChange={(e) => setForm({ ...form, image: e.target.value })} className="input" placeholder="https://..." />
            </Field>
            {form.image && (
              <div className="h-28 rounded-xl overflow-hidden border border-chalk-200 dark:border-white/10">
                <img src={form.image} alt="Oldindan ko'rish" className="h-full w-full object-cover" onError={(e) => { e.currentTarget.style.display = 'none' }} />
              </div>
            )}
            <div className="grid grid-cols-2 gap-4">
              <Field label="Kategoriya">
                <input value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} className="input" placeholder="Dasturlash" />
              </Field>
              <Field label="O'qituvchi">
                <input value={form.instructor} onChange={(e) => setForm({ ...form, instructor: e.target.value })} className="input" placeholder="F.I.Sh" />
              </Field>
              <Field label="Daraja">
                <select value={form.level} onChange={(e) => setForm({ ...form, level: e.target.value })} className="input">
                  <option>Boshlang'ich</option>
                  <option>O'rta</option>
                  <option>Yuqori</option>
                </select>
              </Field>
              <Field label="Davomiyligi">
                <input value={form.duration} onChange={(e) => setForm({ ...form, duration: e.target.value })} className="input" placeholder="6 soat" />
              </Field>
            </div>
            <Field label="Darslar soni">
              <input type="number" min="1" value={form.lessons} onChange={(e) => setForm({ ...form, lessons: e.target.value })} className="input" />
            </Field>
            <button type="submit" className="btn-primary w-full">{editingId ? 'Saqlash' : "Kursni qo'shish"}</button>
          </form>
        </div>
      )}

      {lessonsCourse && (
        <LessonsModal course={lessonsCourse} onClose={() => setLessonsCourseId(null)} />
      )}
    </div>
  )
}

function LessonsModal({ course, onClose }) {
  const { addLesson, editLesson, deleteLesson } = useData()
  const [newLesson, setNewLesson] = useState({ title: '', duration: '' })
  const [editingLessonId, setEditingLessonId] = useState(null)
  const [editDraft, setEditDraft] = useState({ title: '', duration: '' })

  const submitNew = (e) => {
    e.preventDefault()
    if (!newLesson.title.trim()) return
    addLesson(course.id, newLesson)
    setNewLesson({ title: '', duration: '' })
  }

  const startEdit = (l) => {
    setEditingLessonId(l.id)
    setEditDraft({ title: l.title, duration: l.duration })
  }

  const saveEdit = (lessonId) => {
    editLesson(course.id, lessonId, editDraft)
    setEditingLessonId(null)
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-ink-950/60 backdrop-blur-sm" onClick={onClose}>
      <div onClick={(e) => e.stopPropagation()} className="w-full max-w-lg card-surface p-6 space-y-4 max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between">
          <div>
            <p className="eyebrow mb-1">Darslar</p>
            <h2 className="font-display text-lg font-semibold">{course.title}</h2>
          </div>
          <button type="button" onClick={onClose} className="p-1 text-ink-900/40 dark:text-chalk-100/40"><X size={20} /></button>
        </div>

        <div className="space-y-2">
          {course.curriculum.length === 0 && (
            <p className="text-sm text-ink-500 dark:text-chalk-400">Hozircha darslar yo'q. Quyidan qo'shing.</p>
          )}
          {course.curriculum.map((l, i) => (
            <div key={l.id} className="flex items-center gap-2 rounded-xl border border-chalk-200 dark:border-white/10 p-3">
              <GripVertical size={14} className="text-ink-900/20 dark:text-chalk-100/20 shrink-0" />
              {editingLessonId === l.id ? (
                <div className="flex-1 grid grid-cols-[1fr_90px] gap-2">
                  <input autoFocus value={editDraft.title} onChange={(e) => setEditDraft({ ...editDraft, title: e.target.value })} className="input !py-1.5 text-sm" />
                  <input value={editDraft.duration} onChange={(e) => setEditDraft({ ...editDraft, duration: e.target.value })} className="input !py-1.5 text-sm" placeholder="12:00" />
                </div>
              ) : (
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium truncate">{i + 1}. {l.title}</p>
                  <p className="text-xs text-ink-500 dark:text-chalk-400">{l.duration}</p>
                </div>
              )}
              <div className="flex items-center gap-1 shrink-0">
                {editingLessonId === l.id ? (
                  <button onClick={() => saveEdit(l.id)} className="p-2 rounded-lg text-teal-600 hover:bg-teal-500/10" aria-label="Saqlash"><Check size={15} /></button>
                ) : (
                  <button onClick={() => startEdit(l)} className="p-2 rounded-lg text-ink-900/40 hover:text-signal-500 hover:bg-signal-500/10 dark:text-chalk-100/40" aria-label="Tahrirlash"><Pencil size={15} /></button>
                )}
                <button onClick={() => deleteLesson(course.id, l.id)} className="p-2 rounded-lg text-ink-900/30 hover:text-ember-500 hover:bg-ember-500/10 dark:text-chalk-100/30" aria-label="O'chirish"><Trash2 size={15} /></button>
              </div>
            </div>
          ))}
        </div>

        <form onSubmit={submitNew} className="flex items-end gap-2 pt-3 border-t border-chalk-200 dark:border-white/10">
          <Field label="Yangi dars nomi">
            <input value={newLesson.title} onChange={(e) => setNewLesson({ ...newLesson, title: e.target.value })} className="input" placeholder="Dars nomi" />
          </Field>
          <Field label="Davomiyligi">
            <input value={newLesson.duration} onChange={(e) => setNewLesson({ ...newLesson, duration: e.target.value })} className="input w-24" placeholder="12:00" />
          </Field>
          <button type="submit" className="btn-primary px-4 py-2.5 shrink-0"><Plus size={16} /></button>
        </form>
      </div>
    </div>
  )
}

function Field({ label, children }) {
  return (
    <label className="block flex-1">
      <span className="text-xs font-medium text-ink-500 dark:text-chalk-400 mb-1.5 block">{label}</span>
      {children}
    </label>
  )
}
