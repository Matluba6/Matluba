import { Users, BookOpen, TrendingUp, Wallet } from 'lucide-react'
import { AreaChart, Area, XAxis, ResponsiveContainer, Tooltip, PieChart, Pie, Cell, Legend } from 'recharts'
import { useData } from '../../contexts/DataContext.jsx'

const PIE_COLORS = ['#7B61FF', '#FF7A45', '#2DD4BF', '#9284FF']

export default function AdminDashboard() {
  const { adminStats, enrollmentTrend, courseDistribution, studentsList } = useData()

  return (
    <div className="space-y-8">
      <div>
        <p className="eyebrow mb-1">Boshqaruv konsoli</p>
        <h1 className="font-display text-2xl sm:text-3xl font-semibold">Platforma umumiy ko'rinishi</h1>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
        <StatCard icon={Users} label="Jami o'quvchilar" value={adminStats.totalStudents.toLocaleString('en-US')} sub={`+${adminStats.newSignupsWeek} shu hafta`} />
        <StatCard icon={TrendingUp} label="Bugun faol" value={adminStats.activeToday.toLocaleString('en-US')} sub="oxirgi 24 soat" />
        <StatCard icon={BookOpen} label="Jami kurslar" value={adminStats.totalCourses} sub={`${adminStats.completionRate}% tugatish ko'rsatkichi`} />
        <StatCard icon={Wallet} label="Oylik daromad" value={`${(adminStats.revenue / 1000000).toFixed(1)}M so'm`} sub="+12% o'tgan oyga nisbatan" />
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 card-surface p-6">
          <h2 className="font-display font-semibold text-lg mb-1">Ro'yxatdan o'tish dinamikasi</h2>
          <p className="text-xs text-ink-500 dark:text-chalk-400 mb-4">so'nggi 6 oy</p>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={enrollmentTrend}>
                <defs>
                  <linearGradient id="colorStudents" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#7B61FF" stopOpacity={0.4} />
                    <stop offset="95%" stopColor="#7B61FF" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <XAxis dataKey="month" tick={{ fontSize: 11, fill: '#9098A8' }} axisLine={false} tickLine={false} />
                <Tooltip contentStyle={{ borderRadius: 12, border: 'none', fontSize: 12, boxShadow: '0 8px 24px rgba(0,0,0,0.2)' }} />
                <Area type="monotone" dataKey="students" stroke="#7B61FF" strokeWidth={2.5} fill="url(#colorStudents)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="card-surface p-6">
          <h2 className="font-display font-semibold text-lg mb-4">Kurslar taqsimoti</h2>
          <div className="h-56">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={courseDistribution} dataKey="value" nameKey="name" innerRadius={50} outerRadius={80} paddingAngle={3}>
                  {courseDistribution.map((_, i) => <Cell key={i} fill={PIE_COLORS[i % PIE_COLORS.length]} />)}
                </Pie>
                <Tooltip contentStyle={{ borderRadius: 12, border: 'none', fontSize: 12 }} />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="grid grid-cols-2 gap-2 mt-2">
            {courseDistribution.map((d, i) => (
              <div key={d.name} className="flex items-center gap-2 text-xs">
                <span className="h-2 w-2 rounded-full" style={{ background: PIE_COLORS[i % PIE_COLORS.length] }} />
                <span className="text-ink-600 dark:text-chalk-300">{d.name}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="card-surface p-6">
        <div className="flex items-center justify-between mb-5">
          <h2 className="font-display font-semibold text-lg">So'nggi faol o'quvchilar</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left text-ink-400 dark:text-chalk-500 text-xs uppercase font-mono-num">
                <th className="pb-3 font-medium">O'quvchi</th>
                <th className="pb-3 font-medium">Kurslar</th>
                <th className="pb-3 font-medium">Progress</th>
                <th className="pb-3 font-medium">Holat</th>
              </tr>
            </thead>
            <tbody>
              {studentsList.slice(0, 5).map((s) => (
                <tr key={s.id} className="border-t border-chalk-200 dark:border-white/5">
                  <td className="py-3">
                    <div className="flex items-center gap-3">
                      <img src={`https://api.dicebear.com/9.x/notionists/svg?seed=${s.name}`} className="h-8 w-8 rounded-full bg-signal-500/10" alt="" />
                      <div>
                        <p className="font-medium">{s.name}</p>
                        <p className="text-xs text-ink-400 dark:text-chalk-500">{s.email}</p>
                      </div>
                    </div>
                  </td>
                  <td className="font-mono-num">{s.courses}</td>
                  <td className="font-mono-num">{s.progress}%</td>
                  <td>
                    <span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium ${s.status === 'active' ? 'bg-teal-500/10 text-teal-600 dark:text-teal-400' : 'bg-ink-900/5 text-ink-500 dark:bg-white/5 dark:text-chalk-400'}`}>
                      <span className={`h-1.5 w-1.5 rounded-full ${s.status === 'active' ? 'bg-teal-500' : 'bg-ink-400'}`} />
                      {s.status === 'active' ? 'Faol' : 'Nofaol'}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}

function StatCard({ icon: Icon, label, value, sub }) {
  return (
    <div className="card-surface p-5">
      <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-signal-500/10 text-signal-500 mb-4">
        <Icon size={18} />
      </span>
      <p className="font-display text-2xl font-semibold font-mono-num">{value}</p>
      <p className="text-sm text-ink-500 dark:text-chalk-400 mt-0.5">{label}</p>
      <p className="text-xs text-teal-600 dark:text-teal-400 mt-1">{sub}</p>
    </div>
  )
}
