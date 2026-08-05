import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'

export default function CTA() {
  return (
    <section className="py-24 sm:py-32">
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <div className="relative overflow-hidden rounded-3xl bg-ink-900 px-8 py-16 sm:px-16 sm:py-20 text-center">
          <div className="absolute -top-24 -left-24 h-72 w-72 rounded-full bg-signal-500/30 blur-[100px]" />
          <div className="absolute -bottom-24 -right-24 h-72 w-72 rounded-full bg-ember-500/20 blur-[100px]" />
          <div className="relative">
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-white tracking-tight max-w-2xl mx-auto">
              Bugundan boshlab AI bilan tezroq o'rganing
            </h2>
            <p className="mt-4 text-chalk-300 max-w-lg mx-auto">
              Ro'yxatdan o'ting va birinchi darsni bugun kuning boshlang — hech qanday karta talab qilinmaydi.
            </p>
            <Link to="/register" className="mt-8 inline-flex btn-primary !bg-white !text-ink-900 hover:!bg-chalk-100 shadow-none">
              Hoziroq boshlash <ArrowUpRight size={16} />
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
