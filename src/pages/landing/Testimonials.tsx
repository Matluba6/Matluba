import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Star } from 'lucide-react'

gsap.registerPlugin(ScrollTrigger)

const REVIEWS = [
  {
    name: 'Kamola Rahimova',
    role: 'Frontend dasturchi',
    seed: 'Kamola',
    text: 'AI o\'qituvchi menga har bir tushunmagan mavzuni sabr bilan qayta tushuntirdi. Bu xuddi shaxsiy repetitorga ega bo\'lgandek edi.',
  },
  {
    name: 'Otabek Tursunov',
    role: 'Data tahlilchi',
    seed: 'Otabek',
    text: 'Progress tahlili orqali qaysi mavzularda zaif ekanligimni aniq ko\'rdim va shu asosda o\'quv rejamni tuzdim.',
  },
  {
    name: 'Sevinch Qodirova',
    role: 'UX dizayner',
    seed: 'Sevinch',
    text: 'Jonli darslar va uy vazifalari birgalikda juda samarali ishlaydi. Sertifikatni portfoliomga qo\'shdim.',
  },
]

export default function Testimonials() {
  const ref = useRef(null)
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.review-card',
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 0.6, stagger: 0.12, ease: 'power3.out', scrollTrigger: { trigger: ref.current, start: 'top 75%' } }
      )
    }, ref)
    return () => ctx.revert()
  }, [])

  return (
    <section ref={ref} className="py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-xl mb-16">
          <p className="eyebrow mb-3">Fikrlar</p>
          <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight">O'quvchilarimiz nima deydi</h2>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {REVIEWS.map((r) => (
            <div key={r.name} className="review-card card-surface p-6 flex flex-col">
              <div className="flex gap-0.5 mb-4 text-ember-500">
                {Array.from({ length: 5 }).map((_, i) => <Star key={i} size={14} fill="currentColor" />)}
              </div>
              <p className="text-sm text-ink-700 dark:text-chalk-200 leading-relaxed flex-1">"{r.text}"</p>
              <div className="mt-6 flex items-center gap-3">
                <img src={`https://api.dicebear.com/9.x/notionists/svg?seed=${r.seed}`} className="h-10 w-10 rounded-full bg-signal-500/10" alt="" />
                <div>
                  <p className="text-sm font-semibold">{r.name}</p>
                  <p className="text-xs text-ink-500 dark:text-chalk-400">{r.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
