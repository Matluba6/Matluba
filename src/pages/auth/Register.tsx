import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { User, Mail, Lock, ArrowRight } from 'lucide-react'
import Logo from '../../components/layout/Logo.jsx'
import NeuralGraph from '../../components/three/NeuralGraph.jsx'
import { useAuth } from '../../contexts/AuthContext.jsx'
import { useData } from '../../contexts/DataContext.jsx'

export default function Register() {
  const { login } = useAuth()
  const { addStudent } = useData()
  const navigate = useNavigate()
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!name.trim() || !email.trim() || password.length < 8) {
      setError('Iltimos, barcha maydonlarni to\'ldiring (parol kamida 8 belgi).')
      return
    }
    addStudent({ name: name.trim(), email: email.trim(), courses: 0, progress: 0, status: 'active' })
    login('student', { name: name.trim(), email: email.trim(), avatarSeed: name.trim() })
    navigate('/app')
  }

  return (
    <div className="min-h-screen grid lg:grid-cols-2 bg-chalk-50 dark:bg-ink-900 text-ink-900 dark:text-chalk-100">
      <div className="flex items-center justify-center p-6 sm:p-12 order-2 lg:order-1">
        <div className="w-full max-w-sm">
          <div className="lg:hidden mb-8"><Logo /></div>
          <h1 className="font-display text-2xl font-semibold">Hisob yarating</h1>
          <p className="mt-2 text-sm text-ink-500 dark:text-chalk-400">Bir necha soniyada boshlang, hech qanday karta talab qilinmaydi.</p>

          <form onSubmit={handleSubmit} className="mt-8 space-y-4">
            <div>
              <label className="text-sm font-medium mb-1.5 block">To'liq ism</label>
              <div className="flex items-center gap-2 rounded-xl border border-chalk-200 dark:border-white/10 bg-white dark:bg-ink-800 px-4 py-3 focus-within:border-signal-500 transition-colors">
                <User size={16} className="text-ink-400" />
                <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Ismingiz" className="w-full bg-transparent text-sm outline-none" />
              </div>
            </div>
            <div>
              <label className="text-sm font-medium mb-1.5 block">Email</label>
              <div className="flex items-center gap-2 rounded-xl border border-chalk-200 dark:border-white/10 bg-white dark:bg-ink-800 px-4 py-3 focus-within:border-signal-500 transition-colors">
                <Mail size={16} className="text-ink-400" />
                <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="email@misol.uz" className="w-full bg-transparent text-sm outline-none" />
              </div>
            </div>
            <div>
              <label className="text-sm font-medium mb-1.5 block">Parol</label>
              <div className="flex items-center gap-2 rounded-xl border border-chalk-200 dark:border-white/10 bg-white dark:bg-ink-800 px-4 py-3 focus-within:border-signal-500 transition-colors">
                <Lock size={16} className="text-ink-400" />
                <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Kamida 8 ta belgi" className="w-full bg-transparent text-sm outline-none" />
              </div>
            </div>
            {error && <p className="text-xs text-ember-500">{error}</p>}
            <button type="submit" className="btn-primary w-full !py-3.5">
              Ro'yxatdan o'tish <ArrowRight size={16} />
            </button>
          </form>

          <p className="mt-6 text-center text-sm text-ink-500 dark:text-chalk-400">
            Hisobingiz bormi?{' '}
            <Link to="/login" className="text-signal-500 font-medium hover:underline">Kirish</Link>
          </p>
        </div>
      </div>

      <div className="relative hidden lg:flex flex-col justify-between p-12 bg-ink-900 overflow-hidden order-1 lg:order-2">
        <div className="absolute inset-0 opacity-70"><NeuralGraph className="h-full w-full" /></div>
        <div className="relative z-10 self-end">
          <Logo className="[&_span]:text-white" />
        </div>
        <div className="relative z-10 text-white max-w-sm self-end text-right">
          <p className="font-display text-2xl font-semibold leading-snug">
            8,600 dan ortiq o'quvchi Nova bilan o'z sur'atida o'rganmoqda.
          </p>
        </div>
      </div>
    </div>
  )
}
