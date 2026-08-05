import {
  ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid,
  RadarChart, PolarGrid, PolarAngleAxis, Radar, LineChart, Line,
} from 'recharts'
import { TrendingUp, Clock, Award, Percent } from 'lucide-react'
import { useData } from '../../contexts/DataContext.jsx'

export default function AdminAnalytics() {
  const { enrollmentTrend, courseDistribution, skillRadar, weeklyProgress, adminStats } = useData()

  const engagementSeries = weeklyProgress.map((d, i) => ({ ...d, avg: Math.round(35 + Math.sin(i) * 12 + i * 2) }))

  return (
    <div className="space-y-8">
      <div>
        <p className="eyebrow mb-1">Chuqur tahlil</p>
        <h1 className="font-display text-2xl sm:text-3xl font-semibold">Platforma analitikasi</h1>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
        <MetricCard icon={TrendingUp} label="O'sish sur'ati" value="+38%" sub="oxirgi kvartal" />
        <MetricCard icon={Percent} label="Tugatish darajasi" value={`${adminStats.completionRate}%`} sub="barcha kurslar bo'yicha" />
        <MetricCard icon={Clock} label="O'rtacha faollik" value="52 daq/kun" sub="har bir o'quvchi" />
        <MetricCard icon={Award} label="Berilgan sertifikat" value="1,204" sub="jami" />
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        <div className="card-surface p-6">
          <h2 className="font-display font-semibold text-lg mb-1">Kategoriya bo'yicha talab</h2>
          <p className="text-xs text-ink-500 dark:text-chalk-400 mb-4">o'quvchilar ulushi, %</p>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={courseDistribution} layout="vertical" margin={{ left: 10 }}>
                <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="rgba(128,128,128,0.15)" />
                <XAxis type="number" tick={{ fontSize: 11, fill: '#9098A8' }} axisLine={false} tickLine={false} />
                <YAxis type="category" dataKey="name" tick={{ fontSize: 12, fill: '#9098A8' }} axisLine={false} tickLine={false} width={90} />
                <Tooltip contentStyle={{ borderRadius: 12, border: 'none', fontSize: 12 }} />
                <Bar dataKey="value" fill="#7B61FF" radius={[0, 8, 8, 0]} barSize={22} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="card-surface p-6">
          <h2 className="font-display font-semibold text-lg mb-1">Ko'nikmalar xaritasi</h2>
          <p className="text-xs text-ink-500 dark:text-chalk-400 mb-4">platforma bo'yicha o'rtacha</p>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart data={skillRadar}>
                <PolarGrid stroke="rgba(128,128,128,0.2)" />
                <PolarAngleAxis dataKey="skill" tick={{ fontSize: 11, fill: '#9098A8' }} />
                <Radar dataKey="value" stroke="#FF7A45" fill="#FF7A45" fillOpacity={0.35} />
              </RadarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="lg:col-span-2 card-surface p-6">
          <h2 className="font-display font-semibold text-lg mb-1">Ro'yxatdan o'tish va faollik</h2>
          <p className="text-xs text-ink-500 dark:text-chalk-400 mb-4">so'nggi 6 oy</p>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={enrollmentTrend}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(128,128,128,0.15)" />
                <XAxis dataKey="month" tick={{ fontSize: 11, fill: '#9098A8' }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 11, fill: '#9098A8' }} axisLine={false} tickLine={false} />
                <Tooltip contentStyle={{ borderRadius: 12, border: 'none', fontSize: 12 }} />
                <Line type="monotone" dataKey="students" stroke="#2DD4BF" strokeWidth={3} dot={{ r: 4, fill: '#2DD4BF' }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  )
}

function MetricCard({ icon: Icon, label, value, sub }) {
  return (
    <div className="card-surface p-5">
      <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-ember-500/10 text-ember-500 mb-4">
        <Icon size={18} />
      </span>
      <p className="font-display text-2xl font-semibold font-mono-num">{value}</p>
      <p className="text-sm text-ink-500 dark:text-chalk-400 mt-0.5">{label}</p>
      <p className="text-xs text-ink-900/40 dark:text-chalk-100/40 mt-1">{sub}</p>
    </div>
  )
}
