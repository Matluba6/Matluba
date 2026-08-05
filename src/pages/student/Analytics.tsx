import { BarChart3, TrendingUp, Target } from 'lucide-react'
import {
  BarChart, Bar, XAxis, YAxis, ResponsiveContainer, Tooltip, CartesianGrid,
  RadarChart, PolarGrid, PolarAngleAxis, Radar,
} from 'recharts'
import { useData } from '../../contexts/DataContext.jsx'
import ProgressBar from '../../components/ui/ProgressBar.jsx'

export default function Analytics() {
  const { weeklyProgress, skillRadar, courses } = useData()
  const avgProgress = Math.round(courses.reduce((s, c) => s + c.progress, 0) / courses.length)

  return (
    <div className="space-y-8">
      <div className="flex items-center gap-3">
        <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-signal-500/10 text-signal-500">
          <BarChart3 size={20} />
        </span>
        <div>
          <p className="eyebrow">O'sish tahlili</p>
          <h1 className="font-display text-xl sm:text-2xl font-semibold">Progress Analytics</h1>
        </div>
      </div>

      <div className="grid sm:grid-cols-3 gap-5">
        <div className="card-surface p-6">
          <TrendingUp size={18} className="text-teal-500 mb-3" />
          <p className="font-display text-2xl font-semibold font-mono-num">{avgProgress}%</p>
          <p className="text-sm text-ink-500 dark:text-chalk-400">O'rtacha kurs progressi</p>
        </div>
        <div className="card-surface p-6">
          <Target size={18} className="text-signal-500 mb-3" />
          <p className="font-display text-2xl font-semibold font-mono-num">384</p>
          <p className="text-sm text-ink-500 dark:text-chalk-400">Bu oy yechilgan test savollari</p>
        </div>
        <div className="card-surface p-6">
          <BarChart3 size={18} className="text-ember-500 mb-3" />
          <p className="font-display text-2xl font-semibold font-mono-num">12</p>
          <p className="text-sm text-ink-500 dark:text-chalk-400">Ketma-ket faol kunlar</p>
        </div>
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        <div className="card-surface p-6">
          <h2 className="font-display font-semibold text-lg mb-1">Haftalik o'qish vaqti</h2>
          <p className="text-xs text-ink-500 dark:text-chalk-400 mb-4">daqiqalarda</p>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={weeklyProgress}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(128,128,128,0.15)" />
                <XAxis dataKey="day" tick={{ fontSize: 11, fill: '#9098A8' }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 11, fill: '#9098A8' }} axisLine={false} tickLine={false} />
                <Tooltip contentStyle={{ borderRadius: 12, border: 'none', fontSize: 12, boxShadow: '0 8px 24px rgba(0,0,0,0.12)' }} cursor={{ fill: 'rgba(123,97,255,0.06)' }} />
                <Bar dataKey="minutes" fill="#7B61FF" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="card-surface p-6">
          <h2 className="font-display font-semibold text-lg mb-1">Ko'nikmalar xaritasi</h2>
          <p className="text-xs text-ink-500 dark:text-chalk-400 mb-4">yo'nalishlar bo'yicha bilim darajasi</p>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart data={skillRadar}>
                <PolarGrid stroke="rgba(128,128,128,0.2)" />
                <PolarAngleAxis dataKey="skill" tick={{ fontSize: 11, fill: '#9098A8' }} />
                <Radar dataKey="value" stroke="#FF7A45" fill="#FF7A45" fillOpacity={0.25} />
              </RadarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      <div className="card-surface p-6">
        <h2 className="font-display font-semibold text-lg mb-5">Kurslar bo'yicha progress</h2>
        <div className="space-y-5">
          {courses.map((c) => (
            <div key={c.id}>
              <div className="flex justify-between text-sm mb-1.5">
                <span className="font-medium">{c.title}</span>
                <span className="font-mono-num text-ink-500 dark:text-chalk-400">{c.progress}%</span>
              </div>
              <ProgressBar value={c.progress} color={c.color} />
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
