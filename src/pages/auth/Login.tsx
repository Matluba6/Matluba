 import { useState, FormEvent, ChangeEvent } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Mail, Lock, ArrowRight, GraduationCap, ShieldCheck, AlertCircle } from 'lucide-react'
import Logo from '../../components/layout/Logo'
import NeuralGraph from '../../components/three/NeuralGraph'
import { useAuth } from '../../contexts/AuthContext'

type UserRole = 'student' | 'admin'

interface LoginFormData {
  email: string
  password: string
}

interface LoginError {
  field?: keyof LoginFormData
  message: string
}

export default function Login(): JSX.Element {
  const [role, setRole] = useState<UserRole>('student')
  const [formData, setFormData] = useState<LoginFormData>({
    email: role === 'admin' ? 'sardor@nova.uz' : 'madina@nova.uz',
    password: '••••••••'
  })
  const [loading, setLoading] = useState<boolean>(false)
  const [error, setError] = useState<LoginError | null>(null)
  const [showPassword, setShowPassword] = useState<boolean>(false)
  const { login } = useAuth()
  const navigate = useNavigate()

  const handleRoleChange = (newRole: UserRole): void => {
    setRole(newRole)
    setFormData({
      email: newRole === 'admin' ? 'sardor@nova.uz' : 'madina@nova.uz',
      password: '••••••••'
    })
    setError(null)
  }

  const handleInputChange = (e: ChangeEvent<HTMLInputElement>): void => {
    const { name, value } = e.currentTarget
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
    // Clear error when user starts typing
    if (error) {
      setError(null)
    }
  }

  const validateForm = (): boolean => {
    if (!formData.email) {
      setError({ field: 'email', message: 'Email majburiy' })
      return false
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      setError({ field: 'email', message: 'Email noto\'g\'ri' })
      return false
    }
    if (!formData.password || formData.password.length < 6) {
      setError({ field: 'password', message: 'Parol minimal 6 ta belgidan iborat bo\'lishi kerak' })
      return false
    }
    return true
  }

  const handleSubmit = async (e: FormEvent<HTMLFormElement>): Promise<void> => {
    e.preventDefault()
    setError(null)

    if (!validateForm()) {
      return
    }

    setLoading(true)
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 800))
      
      login(role)
      navigate(role === 'admin' ? '/admin' : '/app')
    } catch (err) {
      setError({
        message: err instanceof Error ? err.message : 'Xatolik yuz berdi. Qayta urinib ko\'ring.'
      })
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen grid lg:grid-cols-2 bg-chalk-50 dark:bg-ink-900 text-ink-900 dark:text-chalk-100">
      {/* Left Panel - Hidden on mobile */}
      <div className="relative hidden lg:flex flex-col justify-between p-12 bg-ink-900 overflow-hidden">
        <div className="absolute inset-0 opacity-70">
          <NeuralGraph className="h-full w-full" />
        </div>
        <div className="relative z-10">
          <Logo className="[&_span]:text-white" />
        </div>
        <div className="relative z-10 text-white max-w-sm">
          <p className="font-display text-2xl font-semibold leading-snug">
            "AI o'qituvchi menga har bir tushunmagan mavzuni sabr bilan qayta tushuntirdi."
          </p>
          <p className="mt-4 text-sm text-chalk-300">Kamola Rahimova — Frontend dasturchi</p>
        </div>
      </div>

      {/* Right Panel - Login Form */}
      <div className="flex items-center justify-center p-6 sm:p-12">
        <div className="w-full max-w-sm">
          {/* Logo for mobile */}
          <div className="lg:hidden mb-8">
            <Logo />
          </div>

          {/* Header */}
          <h1 className="font-display text-2xl font-semibold">Xush kelibsiz</h1>
          <p className="mt-2 text-sm text-ink-500 dark:text-chalk-400">
            Davom etish uchun hisobingizga kiring.
          </p>
 {/* Role Selector */}
          <div className="mt-6 grid grid-cols-2 gap-2 rounded-xl bg-chalk-100 dark:bg-ink-800 p-1">
            <button
              type="button"
              onClick={() => handleRoleChange('student')}
              disabled={loading}
              className={`flex items-center justify-center gap-1.5 rounded-lg py-2.5 text-sm font-medium transition-colors disabled:opacity-50 ${
  role === 'student'
    ? 'bg-white dark:bg-ink-700 shadow-sm text-signal-600 dark:text-signal-400'
    : 'text-ink-500 dark:text-chalk-400 hover:text-ink-600 dark:hover:text-chalk-300'
}`}
              aria-pressed={role === 'student'}
            >
              <GraduationCap size={15} />
              O'quvchi
            </button>
            <button
              type="button"
              onClick={() => handleRoleChange('admin')}
              disabled={loading}
             className={`flex items-center justify-center gap-1.5 rounded-lg py-2.5 text-sm font-medium transition-colors disabled:opacity-50 ${
  role === 'admin'
    ? 'bg-white dark:bg-ink-700 shadow-sm text-signal-600 dark:text-signal-400'
    : 'text-ink-500 dark:text-chalk-400 hover:text-ink-600 dark:hover:text-chalk-300'
}`}
              aria-pressed={role === 'admin'}
            >
              <ShieldCheck size={15} />
              Admin
            </button>
          </div>

          {/* Error Message */}
          {error && (
            <div className="mt-4 flex gap-2 rounded-lg bg-red-50 dark:bg-red-900/20 p-3 border border-red-200 dark:border-red-800">
              <AlertCircle size={16} className="text-red-600 dark:text-red-400 flex-shrink-0 mt-0.5" />
              <p className="text-sm text-red-600 dark:text-red-400">{error.message}</p>
            </div>
          )}

          {/* Login Form */}
          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            {/* Email Input */}
            <div>
              <label htmlFor="email" className="text-sm font-medium mb-1.5 block">
                Email
              </label>
              <div
  className={`flex items-center gap-2 rounded-xl border transition-colors px-4 py-3 ${
    error?.field === 'email'
      ? 'border-red-500 dark:border-red-400 bg-red-50 dark:bg-red-900/10'
      : 'border-chalk-200 dark:border-white/10 bg-white dark:bg-ink-800 focus-within:border-signal-500'
  }`}
>
                <Mail size={16} className="text-ink-400 dark:text-chalk-500 flex-shrink-0" />
                <input
                  id="email"
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  disabled={loading}
                  placeholder="example@nova.uz"
                  className="w-full bg-transparent text-sm outline-none placeholder:text-ink-300 dark:placeholder:text-chalk-600 disabled:opacity-50"
                  autoComplete="email"
                  required
                />
              </div>
            </div>

            {/* Password Input */}
            <div>
              <label htmlFor="password" className="text-sm font-medium mb-1.5 block">
                Parol
              </label>
             <div
  className={`flex items-center gap-2 rounded-xl border transition-colors px-4 py-3 ${
    error?.field === 'password'
      ? 'border-red-500 dark:border-red-400 bg-red-50 dark:bg-red-900/10'
      : 'border-chalk-200 dark:border-white/10 bg-white dark:bg-ink-800 focus-within:border-signal-500'
  }`}
>
                <Lock size={16} className="text-ink-400 dark:text-chalk-500 flex-shrink-0" />
 <input
                  id="password"
                  type={showPassword ? 'text' : 'password'}
                  name="password"
                  value={formData.password}
                  onChange={handleInputChange}
                  disabled={loading}
                  placeholder="••••••••"
                  className="w-full bg-transparent text-sm outline-none placeholder:text-ink-300 dark:placeholder:text-chalk-600 disabled:opacity-50"
                  autoComplete="current-password"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  disabled={loading}
                  className="text-ink-400 hover:text-ink-600 dark:text-chalk-500 dark:hover:text-chalk-400 transition-colors disabled:opacity-50"
                  aria-label={showPassword ? 'Parolni yashirish' : 'Parolni ko\'rsatish'}
                >
                  {showPassword ? '🙈' : '👁️'}
                </button>
              </div>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={loading}
              className="btn-primary w-full !py-3.5 disabled:opacity-60 disabled:cursor-not-allowed transition-opacity"
            >
              {loading ? (
                <>
                  <span className="animate-spin inline-block mr-2">⏳</span>
                  Yuklanmoqda...
                </>
              ) : (
                <>
                  Kirish
                  <ArrowRight size={16} />
                </>
              )}
            </button>
          </form>

          {/* Footer Links */}
          <p className="mt-6 text-center text-sm text-ink-500 dark:text-chalk-400">
            Hisobingiz yo'qmi?{' '}
            <Link
              to="/register"
              className="text-signal-500 font-medium hover:underline transition-colors disabled:opacity-50"
            >
              Ro'yxatdan o'ting
            </Link>
          </p>
          <p className="mt-2 text-center text-xs text-ink-400 dark:text-chalk-500">
            Demo rejim: har qanday email/parol bilan kirish mumkin.
          </p>
        </div>
      </div>
    </div>
  )
}