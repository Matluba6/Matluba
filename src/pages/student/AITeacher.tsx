import { useState } from 'react'
import { Bot } from 'lucide-react'
import ChatWindow from '../../components/ui/ChatWindow.jsx'
import { useData } from '../../contexts/DataContext.jsx'

export default function AITeacher() {
  const { courses, aiTeacherSuggestions } = useData()
  const [courseId, setCourseId] = useState(courses[0]?.id)
  const course = courses.find((c) => c.id === courseId)

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-signal-500/10 text-signal-500">
            <Bot size={20} />
          </span>
          <div>
            <p className="eyebrow">Shaxsiy repetitor</p>
            <h1 className="font-display text-xl sm:text-2xl font-semibold">AI O'qituvchi</h1>
          </div>
        </div>
        <select
          value={courseId}
          onChange={(e) => setCourseId(e.target.value)}
          className="rounded-xl border border-chalk-200 dark:border-white/10 bg-white dark:bg-ink-800 px-4 py-2.5 text-sm outline-none"
        >
          {courses.map((c) => <option key={c.id} value={c.id}>{c.title}</option>)}
        </select>
      </div>

      <p className="text-sm text-ink-500 dark:text-chalk-400 -mt-3">
        Hozir <span className="font-medium text-ink-700 dark:text-chalk-200">{course?.title}</span> kursi bo'yicha savol berayapsiz.
      </p>

      <ChatWindow mode="teacher" suggestions={aiTeacherSuggestions} accentColor="signal" />
    </div>
  )
}
