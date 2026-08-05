import { useState } from 'react'
import { Search, MoreVertical, Mail } from 'lucide-react'
import { useData } from '../../contexts/DataContext.jsx'
import ProgressBar from '../../components/ui/ProgressBar.jsx'

export default function AdminStudents() {
  const { studentsList } = useData()
  const [query, setQuery] = useState('')

  const filtered = studentsList.filter((s) =>
    s.name.toLowerCase().includes(query.toLowerCase()) || s.email.toLowerCase().includes(query.toLowerCase())
  )

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between gap-4 flex-wrap">
        <div>
          <p className="eyebrow mb-1">Jamiyat</p>
          <h1 className="font-display text-2xl sm:text-3xl font-semibold">O'quvchilar ({studentsList.length})</h1>
        </div>
        <div className="relative w-full sm:w-72">
          <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-ink-900/30 dark:text-chalk-100/30" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Ism yoki email bo'yicha qidirish..."
            className="input pl-10"
          />
        </div>
      </div>

      <div className="card-surface overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-chalk-100/60 dark:bg-white/[0.03]">
              <tr className="text-left text-ink-500 dark:text-chalk-400 text-xs uppercase font-mono-num">
                <th className="px-6 py-3.5 font-medium">O'quvchi</th>
                <th className="px-6 py-3.5 font-medium">Kurslar</th>
                <th className="px-6 py-3.5 font-medium">Umumiy progress</th>
                <th className="px-6 py-3.5 font-medium">Holat</th>
                <th className="px-6 py-3.5 font-medium text-right">Amallar</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((s) => (
                <tr key={s.id} className="border-t border-chalk-200 dark:border-white/5 hover:bg-chalk-100/40 dark:hover:bg-white/[0.02] transition-colors">
                  <td className="px-6 py-3.5">
                    <div className="flex items-center gap-3">
                      <img src={`https://api.dicebear.com/9.x/notionists/svg?seed=${s.name}`} className="h-9 w-9 rounded-full bg-signal-500/10" alt="" />
                      <div>
                        <p className="font-medium">{s.name}</p>
                        <p className="text-xs text-ink-500 dark:text-chalk-400 flex items-center gap-1"><Mail size={11} />{s.email}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-3.5 font-mono-num">{s.courses}</td>
                  <td className="px-6 py-3.5 w-44">
                    <div className="flex items-center gap-2">
                      <ProgressBar value={s.progress} size="sm" color={s.progress > 60 ? 'teal' : 'signal'} />
                      <span className="font-mono-num text-xs w-9 shrink-0">{s.progress}%</span>
                    </div>
                  </td>
                  <td className="px-6 py-3.5">
                    <span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium ${s.status === 'active' ? 'bg-teal-500/10 text-teal-600 dark:text-teal-400' : 'bg-ink-900/5 text-ink-500 dark:bg-white/5 dark:text-chalk-400'}`}>
                      <span className={`h-1.5 w-1.5 rounded-full ${s.status === 'active' ? 'bg-teal-500' : 'bg-ink-400'}`} />
                      {s.status === 'active' ? 'Faol' : 'Nofaol'}
                    </span>
                  </td>
                  <td className="px-6 py-3.5 text-right">
                    <button className="p-2 rounded-lg text-ink-900/40 hover:bg-ink-900/5 dark:text-chalk-100/40 dark:hover:bg-white/5">
                      <MoreVertical size={16} />
                    </button>
                  </td>
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr>
                  <td colSpan={5} className="px-6 py-10 text-center text-ink-500 dark:text-chalk-400">Hech narsa topilmadi.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
