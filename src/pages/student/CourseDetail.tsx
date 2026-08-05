import { useState } from 'react'
import { useParams, Link, Navigate } from 'react-router-dom'
import { Play, CheckCircle2, Circle, Star, Users, Clock, ClipboardCheck, ArrowLeft } from 'lucide-react'
import { useData } from '../../contexts/DataContext.jsx'
import ProgressBar from '../../components/ui/ProgressBar.jsx'
import { softBg } from '../../utils/colorMaps.js'

export default function CourseDetail() {
  const { id } = useParams()
  const { courses, quizzes, toggleLessonDone } = useData()
  const course = courses.find((c) => c.id === id)
  const [activeLesson, setActiveLesson] = useState(null)
  const [tab, setTab] = useState('curriculum')

  if (!course) return <Navigate to="/app/courses" replace />
  const quiz = quizzes.find((q) => q.courseId === course.id)
  const current = activeLesson || course.curriculum.find((l) => !l.done) || course.curriculum[0]

  return (
    <div className="space-y-6">
      <Link to="/app/courses" className="inline-flex items-center gap-1.5 text-sm text-ink-500 dark:text-chalk-400 hover:text-signal-500 transition-colors">
        <ArrowLeft size={15} /> Kurslarga qaytish
      </Link>

      <div className="grid lg:grid-cols-[1.6fr_1fr] gap-6">
        <div className="space-y-6">
          {/* Video player mock */}
          <div className="relative aspect-video rounded-2xl overflow-hidden bg-ink-900 flex items-center justify-center group cursor-pointer">
            {course.image ? (
              <img src={course.image} alt={course.title} className="absolute inset-0 h-full w-full object-cover opacity-60" />
            ) : (
              <div className={`absolute inset-0 opacity-30 ${softBg[course.color] || softBg.signal}`} />
            )}
            <button className="relative flex h-16 w-16 sm:h-20 sm:w-20 items-center justify-center rounded-full bg-white/90 group-hover:scale-110 transition-transform duration-300 shadow-2xl">
              <Play size={28} className="text-ink-900 ml-1" fill="currentColor" />
            </button>
            <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-white">
              <p className="text-sm font-medium">{current?.title}</p>
              <span className="font-mono-num text-xs">{current?.duration}</span>
            </div>
          </div>

          <div>
            <p className="text-xs font-medium text-signal-500 mb-1">{course.category}</p>
            <h1 className="font-display text-2xl font-semibold">{course.title}</h1>
            <div className="flex flex-wrap items-center gap-4 mt-3 text-sm text-ink-500 dark:text-chalk-400">
              <span className="flex items-center gap-1"><Star size={14} className="text-ember-500" fill="currentColor" /> {course.rating}</span>
              <span className="flex items-center gap-1"><Users size={14} /> {course.students.toLocaleString('en-US')} o'quvchi</span>
              <span className="flex items-center gap-1"><Clock size={14} /> {course.duration}</span>
              <span>{course.instructor}</span>
            </div>
          </div>

          <div className="flex gap-2 border-b border-chalk-200 dark:border-white/10">
            {['curriculum', 'overview'].map((t) => (
              <button
                key={t}
                onClick={() => setTab(t)}
                className={`px-4 py-2.5 text-sm font-medium border-b-2 -mb-px transition-colors ${
                  tab === t ? 'border-signal-500 text-signal-600 dark:text-signal-400' : 'border-transparent text-ink-500 dark:text-chalk-400'
                }`}
              >
                {t === 'curriculum' ? 'Dastur' : 'Tavsif'}
              </button>
            ))}
          </div>

          {tab === 'curriculum' ? (
            <div className="space-y-2">
              {course.curriculum.map((l, i) => (
                <div
                  key={l.id}
                  className={`flex items-center gap-4 rounded-xl p-4 border transition-colors cursor-pointer ${
                    current?.id === l.id ? 'border-signal-500/40 bg-signal-500/5' : 'border-chalk-200 dark:border-white/10 hover:border-signal-500/30'
                  }`}
                  onClick={() => setActiveLesson(l)}
                >
                  <button
                    onClick={(e) => { e.stopPropagation(); toggleLessonDone(course.id, l.id) }}
                    className="shrink-0"
                    aria-label="Belgilash"
                  >
                    {l.done ? <CheckCircle2 size={20} className="text-teal-500" /> : <Circle size={20} className="text-ink-300 dark:text-chalk-600" />}
                  </button>
                  <span className="font-mono-num text-xs text-ink-400 w-5">{i + 1}</span>
                  <p className={`flex-1 text-sm ${l.done ? 'text-ink-400 dark:text-chalk-500 line-through' : ''}`}>{l.title}</p>
                  <span className="font-mono-num text-xs text-ink-500 dark:text-chalk-400">{l.duration}</span>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-ink-600 dark:text-chalk-300 leading-relaxed">{course.description}</p>
          )}
        </div>

        {/* Sidebar */}
        <div className="space-y-5">
          <div className="card-surface p-6">
            <p className="text-sm font-medium mb-2">Kurs progressi</p>
            <ProgressBar value={course.progress} color={course.color} size="lg" />
            <p className="mt-2 font-mono-num text-2xl font-semibold">{course.progress}%</p>
            <p className="text-xs text-ink-500 dark:text-chalk-400 mt-1">
              {course.curriculum.filter((l) => l.done).length} / {course.curriculum.length} dars tugallandi
            </p>
          </div>

          {quiz && (
            <Link to={`/app/quiz/${quiz.id}`} className={`card-surface p-6 flex items-center gap-4 hover:-translate-y-1 transition-transform duration-300`}>
              <span className={`flex h-12 w-12 items-center justify-center rounded-xl ${softBg[course.color] || softBg.signal}`}>
                <ClipboardCheck size={20} />
              </span>
              <div>
                <p className="font-medium">Bilim testi</p>
                <p className="text-xs text-ink-500 dark:text-chalk-400">{quiz.questions.length} ta savol</p>
              </div>
            </Link>
          )}

          <div className="card-surface p-6">
            <p className="text-sm font-medium mb-3">O'qituvchi</p>
            <div className="flex items-center gap-3">
              <img src={`https://api.dicebear.com/9.x/notionists/svg?seed=${course.instructor}`} className="h-11 w-11 rounded-full bg-signal-500/10" alt="" />
              <div>
                <p className="text-sm font-semibold">{course.instructor}</p>
                <p className="text-xs text-ink-500 dark:text-chalk-400">{course.category} bo'yicha ekspert</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
