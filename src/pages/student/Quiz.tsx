import { useState, useRef, useEffect } from 'react'
import { useParams, Link, Navigate } from 'react-router-dom'
import gsap from 'gsap'
import { CheckCircle2, XCircle, ArrowRight, RotateCcw, Award } from 'lucide-react'
import { useData } from '../../contexts/DataContext.jsx'
import ProgressBar from '../../components/ui/ProgressBar.jsx'

export default function Quiz() {
  const { id } = useParams()
  const { quizzes, courses } = useData()
  const quiz = quizzes.find((q) => q.id === id)
  const course = courses.find((c) => c.id === quiz?.courseId)

  const [step, setStep] = useState(0)
  const [selected, setSelected] = useState(null)
  const [answers, setAnswers] = useState([])
  const [finished, setFinished] = useState(false)
  const resultRef = useRef(null)

  useEffect(() => {
    if (finished && resultRef.current) {
      gsap.fromTo(resultRef.current, { opacity: 0, y: 20, scale: 0.96 }, { opacity: 1, y: 0, scale: 1, duration: 0.6, ease: 'back.out(1.4)' })
    }
  }, [finished])

  if (!quiz) return <Navigate to="/app/courses" replace />

  const question = quiz.questions[step]
  const score = answers.filter((a) => a.correct).length

  const handleSelect = (idx) => {
    if (selected !== null) return
    setSelected(idx)
    setAnswers((prev) => [...prev, { qId: question.id, correct: idx === question.answer }])
  }

  const handleNext = () => {
    if (step + 1 < quiz.questions.length) {
      setStep((s) => s + 1)
      setSelected(null)
    } else {
      setFinished(true)
    }
  }

  const handleRestart = () => {
    setStep(0)
    setSelected(null)
    setAnswers([])
    setFinished(false)
  }

  if (finished) {
    const pct = Math.round((score / quiz.questions.length) * 100)
    return (
      <div className="max-w-lg mx-auto">
        <div ref={resultRef} className="card-surface p-10 text-center">
          <span className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-signal-500/10 text-signal-500">
            <Award size={36} />
          </span>
          <h1 className="font-display text-2xl font-semibold mb-2">Test yakunlandi!</h1>
          <p className="text-ink-500 dark:text-chalk-400 mb-6">
            Siz {quiz.questions.length} savoldan {score} tasiga to'g'ri javob berdingiz.
          </p>
          <p className="font-display text-4xl font-bold font-mono-num text-signal-500 mb-6">{pct}%</p>
          <ProgressBar value={pct} color={pct >= 70 ? 'teal' : 'ember'} size="lg" />
          <div className="mt-8 flex flex-col sm:flex-row gap-3">
            <button onClick={handleRestart} className="btn-secondary flex-1">
              <RotateCcw size={15} /> Qayta urinish
            </button>
            <Link to={course ? `/app/courses/${course.id}` : '/app/courses'} className="btn-primary flex-1">
              Kursga qaytish <ArrowRight size={15} />
            </Link>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <div>
        <p className="eyebrow mb-1">{course?.title}</p>
        <h1 className="font-display text-2xl font-semibold">{quiz.title}</h1>
      </div>

      <div className="flex items-center gap-3">
        <ProgressBar value={((step) / quiz.questions.length) * 100} color="signal" />
        <span className="font-mono-num text-sm text-ink-500 dark:text-chalk-400 shrink-0">{step + 1}/{quiz.questions.length}</span>
      </div>

      <div className="card-surface p-8">
        <h2 className="font-display text-xl font-medium mb-6 leading-snug">{question.text}</h2>
        <div className="space-y-3">
          {question.options.map((opt, idx) => {
            const isCorrect = idx === question.answer
            const isSelected = idx === selected
            let style = 'border-chalk-200 dark:border-white/10 hover:border-signal-500/40'
            if (selected !== null) {
              if (isCorrect) style = 'border-teal-500 bg-teal-500/5'
              else if (isSelected) style = 'border-ember-500 bg-ember-500/5'
            }
            return (
              <button
                key={idx}
                onClick={() => handleSelect(idx)}
                disabled={selected !== null}
                className={`w-full flex items-center justify-between gap-3 rounded-xl border p-4 text-left text-sm font-medium transition-colors ${style}`}
              >
                <span>{opt}</span>
                {selected !== null && isCorrect && <CheckCircle2 size={18} className="text-teal-500 shrink-0" />}
                {selected !== null && isSelected && !isCorrect && <XCircle size={18} className="text-ember-500 shrink-0" />}
              </button>
            )
          })}
        </div>

        {selected !== null && (
          <button onClick={handleNext} className="btn-primary w-full mt-6">
            {step + 1 < quiz.questions.length ? 'Keyingi savol' : 'Natijani ko\'rish'} <ArrowRight size={15} />
          </button>
        )}
      </div>
    </div>
  )
}
