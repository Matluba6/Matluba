import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Check } from 'lucide-react'

gsap.registerPlugin(ScrollTrigger)

const PLANS = [
  {
    name: 'Boshlang\'ich',
    price: '0',
    period: '/oy',
    desc: 'Platformani sinab ko\'rish uchun',
    features: ['3 ta video kurs', 'Haftalik 1 ta test', 'AI Chat — cheklangan', 'Hamjamiyat forumiga kirish'],
    highlight: false,
  },
  {
    name: 'Premium',
    price: '149,000',
    period: 'so\'m/oy',
    desc: 'Faol o\'quvchilar uchun',
    features: ['Barcha video kurslar', 'Cheksiz testlar', 'AI O\'qituvchi — to\'liq', 'Jonli darslarda ishtirok', 'Sertifikatlar', 'Progress tahlili'],
    highlight: true,
  },
  {
    name: 'Jamoa',
    price: '499,000',
    period: 'so\'m/oy',
    desc: 'Ta\'lim markazlari uchun',
    features: ['Premium\'dagi barchasi', '10 tagacha foydalanuvchi', 'Admin boshqaruv paneli', 'Shaxsiy hisobotlar', 'Ustuvor yordam'],
    highlight: false,
  },
]

export default function Pricing() {
  const ref = useRef(null)
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.price-card',
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 0.6, stagger: 0.12, ease: 'power3.out', scrollTrigger: { trigger: ref.current, start: 'top 75%' } }
      )
    }, ref)
    return () => ctx.revert()
  }, [])

  return (
    <section id="pricing" ref={ref} className="py-24 sm:py-32 bg-chalk-100/60 dark:bg-ink-800/30">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-xl mb-16 mx-auto text-center">
          <p className="eyebrow mb-3">Narxlar</p>
          <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight">O'zingizga mos rejani tanlang</h2>
        </div>
        <div className="grid md:grid-cols-3 gap-6 items-start">
          {PLANS.map((p) => (
            <div
              key={p.name}
              className={`price-card rounded-2xl p-8 flex flex-col ${
                p.highlight
                  ? 'bg-ink-900 dark:bg-ink-800 text-white shadow-glow scale-[1.03] border border-signal-500/30'
                  : 'card-surface'
              }`}
            >
              {p.highlight && (
                <span className="self-start mb-4 rounded-full bg-signal-500 px-3 py-1 text-xs font-mono-num">Eng ommabop</span>
              )}
              <h3 className="font-display font-semibold text-lg">{p.name}</h3>
              <p className={`text-sm mt-1 ${p.highlight ? 'text-chalk-300' : 'text-ink-500 dark:text-chalk-400'}`}>{p.desc}</p>
              <div className="mt-6 flex items-baseline gap-1">
                <span className="font-display text-3xl font-semibold font-mono-num">{p.price}</span>
                <span className={`text-sm ${p.highlight ? 'text-chalk-400' : 'text-ink-500 dark:text-chalk-400'}`}>{p.period}</span>
              </div>
              <ul className="mt-6 space-y-3 flex-1">
                {p.features.map((f) => (
                  <li key={f} className="flex items-start gap-2 text-sm">
                    <Check size={16} className={p.highlight ? 'text-teal-400 mt-0.5 shrink-0' : 'text-signal-500 mt-0.5 shrink-0'} />
                    <span className={p.highlight ? 'text-chalk-200' : 'text-ink-700 dark:text-chalk-200'}>{f}</span>
                  </li>
                ))}
              </ul>
              <Link
                to="/register"
                className={`mt-8 text-center rounded-full py-3 text-sm font-display font-medium transition-all duration-300 hover:-translate-y-0.5 ${
                  p.highlight ? 'bg-signal-500 hover:bg-signal-600 text-white' : 'border border-ink-900/10 dark:border-white/15 hover:border-signal-500 hover:text-signal-500'
                }`}
              >
                Tanlash
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
