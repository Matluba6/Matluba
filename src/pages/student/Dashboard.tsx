import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import gsap from 'gsap'
import { AreaChart, Area, XAxis, ResponsiveContainer, Tooltip } from 'recharts'
import { Flame, BookOpen, Award, Radio, ArrowUpRight, Clock } from 'lucide-react'
import { useAuth } from '../../contexts/AuthContext.jsx'
import { useData } from '../../contexts/DataContext.jsx'
import ProgressBar from '../../components/ui/ProgressBar.jsx'
import Badge from '../../components/ui/Badge.jsx'
import { softBg } from '../../utils/colorMaps.js'

export default function Dashboard() {
  const { user } = useAuth()
  const { courses, weeklyProgress, liveLessons, homeworks } = useData()
  const ref = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo('.dash-card', { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.5, stagger: 0.06, ease: 'power3.out' })
    }, ref)
    return () => ctx.revert()
  }, [])

  const inProgress = courses.filter((c) => c.progress > 0 && c.progress < 100)
  const nextLive = liveLessons.find((l) => l.status === 'upcoming' || l.status === 'live')
  const pendingHw = homeworks.filter((h) => h.status === 'pending')

  return (
    <div ref={ref} className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <p className="eyebrow mb-1">Bugun, {new Date().toLocaleDateString('uz-UZ', { weekday: 'long', day: 'numeric', month: 'long' })}</p>
          <h1 className="font-display text-2xl sm:text-3xl font-semibold">Xush kelibsiz, {user?.name?.split(' ')[0]} </h1>
        </div>
        <div className="dash-card flex items-center gap-2 rounded-full bg-ember-500/10 text-ember-600 dark:text-ember-400 px-4 py-2 text-sm font-medium">
          <Flame size={16} /> {user?.streak} kunlik seriya
        </div>
      </div>

      {/* Stat cards */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
        <StatCard icon={BookOpen} color="signal" label="Faol kurslar" value={inProgress.length} sub={`${courses.length} ta jami`} />
        <StatCard icon={Award} color="teal" label="Sertifikatlar" value={1} sub="oxirgi: Frontend Asoslari" />
        <StatCard icon={Clock} color="ember" label="Bu hafta o'qildi" value="6.2 soat" sub="+18% o'tgan haftaga nisbatan" />
        <StatCard icon={Radio} color="signal" label="Uy vazifalari" value={pendingHw.length} sub="bajarilishi kutilmoqda" />
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Continue learning */}
        <div className="dash-card lg:col-span-2 card-surface p-6">
          <div className="flex items-center justify-between mb-5">
            <h2 className="font-display font-semibold text-lg">O'qishni davom ettiring</h2>
            <Link to="/app/courses" className="text-sm text-signal-500 font-medium flex items-center gap-1 hover:gap-1.5 transition-all">
              Barchasi <ArrowUpRight size={14} />
            </Link>
          </div>
          <div className="space-y-4">
            {inProgress.map((c) => (
              <Link key={c.id} to={`/app/courses/${c.id}`} className="flex items-center gap-4 rounded-xl p-3 -mx-3 hover:bg-chalk-100 dark:hover:bg-white/5 transition-colors group">
                <div className={`h-14 w-14 shrink-0 rounded-xl flex items-center justify-center font-display font-semibold ${softBg[c.color] || softBg.signal}`}>
                  {c.title.slice(0, 1)}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-medium truncate group-hover:text-signal-500 transition-colors">{c.title}</p>
                  <p className="text-xs text-ink-500 dark:text-chalk-400 mb-2">{c.instructor} · {c.lessons} dars</p>
                  <ProgressBar value={c.progress} color={c.color} size="sm" />
                </div>
                <span className="font-mono-num text-sm text-ink-500 dark:text-chalk-400">{c.progress}%</span>
              </Link>
            ))}
          </div>
        </div>

        {/* Weekly activity chart */}
        <div className="dash-card card-surface p-6">
          <h2 className="font-display font-semibold text-lg mb-1">Haftalik faollik</h2>
          <p className="text-xs text-ink-500 dark:text-chalk-400 mb-4">daqiqalarda o'qish vaqti</p>
          <div className="h-40">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={weeklyProgress}>
                <defs>
                  <linearGradient id="colorMin" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#7B61FF" stopOpacity={0.4} />
                    <stop offset="95%" stopColor="#7B61FF" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <XAxis dataKey="day" tick={{ fontSize: 11, fill: '#9098A8' }} axisLine={false} tickLine={false} />
                <Tooltip contentStyle={{ borderRadius: 12, border: 'none', fontSize: 12, boxShadow: '0 8px 24px rgba(0,0,0,0.12)' }} />
                <Area type="monotone" dataKey="minutes" stroke="#7B61FF" strokeWidth={2} fill="url(#colorMin)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>

          {nextLive && (
            <div className="mt-5 rounded-xl bg-signal-500/5 border border-signal-500/20 p-4">
              <div className="flex items-center gap-2 mb-1">
                <Radio size={14} className="text-signal-500" />
                <Badge color={nextLive.status === 'live' ? 'ember' : 'signal'}>
                  {nextLive.status === 'live' ? 'Jonli efirda' : 'Tez orada'}
                </Badge>
              </div>
              <p className="text-sm font-medium">{nextLive.title}</p>
              <p className="text-xs text-ink-500 dark:text-chalk-400 mt-1">{nextLive.date} · {nextLive.time}</p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

function StatCard({ icon: Icon, color, label, value, sub }) {
  return (
    <div className="dash-card card-surface p-5">
      <div className="flex items-center justify-between mb-4">
        <span className={`flex h-10 w-10 items-center justify-center rounded-lg ${softBg[color] || softBg.signal}`}>
          <Icon size={18} />
        </span>
      </div>
      <p className="font-display text-2xl font-semibold font-mono-num">{value}</p>
      <p className="text-sm text-ink-500 dark:text-chalk-400 mt-0.5">{label}</p>
      <p className="text-xs text-ink-400 dark:text-chalk-500 mt-1">{sub}</p>
    </div>
  )
}
