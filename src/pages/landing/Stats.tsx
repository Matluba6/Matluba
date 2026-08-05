import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const STATS = [
  { value: 8624, suffix: '+', label: 'Faol o\'quvchilar' },
  { value: 46, suffix: '', label: 'Yo\'nalish bo\'yicha kurslar' },
  { value: 71, suffix: '%', label: 'Kursni tugatish ko\'rsatkichi' },
  { value: 214, suffix: '', label: 'Haftalik jonli darslar' },
]

export default function Stats() {
  const ref = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      const counters = gsap.utils.toArray('.stat-num')
      counters.forEach((el) => {
        const target = Number(el.dataset.value)
        const obj = { val: 0 }
        gsap.to(obj, {
          val: target,
          duration: 1.6,
          ease: 'power2.out',
          scrollTrigger: { trigger: el, start: 'top 85%', once: true },
          onUpdate: () => {
            el.textContent = Math.floor(obj.val).toLocaleString('en-US')
          },
        })
      })
    }, ref)
    return () => ctx.revert()
  }, [])

  return (
    <section ref={ref} className="py-20 border-y border-chalk-200 dark:border-white/5">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 grid grid-cols-2 md:grid-cols-4 gap-8">
        {STATS.map((s) => (
          <div key={s.label} className="text-center md:text-left">
            <p className="font-display text-3xl sm:text-4xl font-semibold">
              <span className="stat-num font-mono-num" data-value={s.value}>0</span>
              <span className="text-signal-500">{s.suffix}</span>
            </p>
            <p className="mt-2 text-sm text-ink-500 dark:text-chalk-400">{s.label}</p>
          </div>
        ))}
      </div>
    </section>
  )
}

