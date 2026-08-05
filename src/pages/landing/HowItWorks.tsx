import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const STEPS = [
  { n: '01', title: 'Ro\'yxatdan o\'ting', desc: 'Bir necha soniyada akkount yarating va qiziqishlaringizni belgilang.' },
  { n: '02', title: 'AI darajangizni aniqlaydi', desc: 'Qisqa diagnostik test orqali bilim darajangiz aniqlanadi.' },
  { n: '03', title: 'Shaxsiy dastur tuziladi', desc: 'Sizga mos video darslar, testlar va vazifalar tartibga solinadi.' },
  { n: '04', title: 'O\'rganing va sertifikat oling', desc: 'Kursni yakunlab, tasdiqlangan raqamli sertifikatingizni qo\'lga kiriting.' },
]

export default function HowItWorks() {
  const ref = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.step-row',
        { opacity: 0, x: -30 },
        {
          opacity: 1, x: 0, duration: 0.6, stagger: 0.15, ease: 'power3.out',
          scrollTrigger: { trigger: ref.current, start: 'top 70%' },
        }
      )
      gsap.fromTo(
        '.step-line',
        { scaleY: 0 },
        {
          scaleY: 1, duration: 1.2, ease: 'power2.inOut', transformOrigin: 'top',
          scrollTrigger: { trigger: ref.current, start: 'top 60%', end: 'bottom 80%', scrub: 1 },
        }
      )
    }, ref)
    return () => ctx.revert()
  }, [])

  return (
    <section id="how" ref={ref} className="relative py-24 sm:py-32 bg-chalk-100/60 dark:bg-ink-800/30">
      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        <div className="max-w-xl mb-16">
          <p className="eyebrow mb-3">Jarayon</p>
          <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight">Qanday ishlaydi</h2>
        </div>

        <div className="relative pl-10">
          <div className="step-line absolute left-[15px] top-2 bottom-2 w-px bg-signal-500/40" />
          <div className="space-y-12">
            {STEPS.map((s) => (
              <div key={s.n} className="step-row relative">
                <span className="absolute -left-10 top-0 flex h-8 w-8 items-center justify-center rounded-full bg-signal-500 text-white text-xs font-mono-num font-semibold ring-4 ring-chalk-100 dark:ring-ink-900">
                  {s.n}
                </span>
                <h3 className="font-display font-semibold text-xl mb-1.5">{s.title}</h3>
                <p className="text-ink-600 dark:text-chalk-300 max-w-lg">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
