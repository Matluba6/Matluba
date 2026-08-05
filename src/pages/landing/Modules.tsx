import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import {
  PlayCircle, ClipboardCheck, Award, Bot, MessageCircle,
  NotebookPen, Radio, BarChart3,
} from 'lucide-react'

gsap.registerPlugin(ScrollTrigger)

const MODULES = [
  { code: 'MOD—01', title: 'Video darslar', icon: PlayCircle, color: 'signal', desc: 'HD sifatdagi video darslar, sur\'atni moslashtirish va offline ko\'rish imkoniyati bilan.' },
  { code: 'MOD—02', title: 'Test (Quiz)', icon: ClipboardCheck, color: 'ember', desc: 'Har bir mavzudan so\'ng bilimingizni avtomatik baholaydigan interaktiv testlar.' },
  { code: 'MOD—03', title: 'Sertifikat', icon: Award, color: 'teal', desc: 'Kursni tugatgach, tekshirilishi mumkin bo\'lgan raqamli sertifikat oling.' },
  { code: 'MOD—04', title: 'AI O\'qituvchi', icon: Bot, color: 'signal', desc: 'Har qanday mavzuni sizga moslab, alohida repetitor kabi tushuntiruvchi AI.' },
  { code: 'MOD—05', title: 'AI Chat', icon: MessageCircle, color: 'ember', desc: 'O\'qish jarayonida tug\'iladigan har qanday savolga tezkor javob beruvchi yordamchi.' },
  { code: 'MOD—06', title: 'Uy vazifalari', icon: NotebookPen, color: 'teal', desc: 'Amaliy topshiriqlar bilan bilimni mustahkamlang va AI orqali fikr-mulohaza oling.' },
  { code: 'MOD—07', title: 'Jonli darslar', icon: Radio, color: 'signal', desc: 'O\'qituvchilar bilan real vaqtda muloqot qiling, savol bering, muhokama qiling.' },
  { code: 'MOD—08', title: 'Progress tahlili', icon: BarChart3, color: 'ember', desc: 'Kuchli va zaif tomonlaringizni ko\'rsatuvchi batafsil o\'sish tahlili.' },
]

const colorClasses = {
  signal: 'bg-signal-500/10 text-signal-500 group-hover:bg-signal-500 group-hover:text-white',
  ember: 'bg-ember-500/10 text-ember-500 group-hover:bg-ember-500 group-hover:text-white',
  teal: 'bg-teal-500/10 text-teal-500 group-hover:bg-teal-500 group-hover:text-white',
}

export default function Modules() {
  const ref = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.module-card',
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          stagger: 0.08,
          ease: 'power3.out',
          scrollTrigger: { trigger: ref.current, start: 'top 75%' },
        }
      )
    }, ref)
    return () => ctx.revert()
  }, [])

  return (
    <section id="modules" ref={ref} className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-2xl mb-16">
          <p className="eyebrow mb-3">Platforma tarkibi</p>
          <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight">
            Bitta akkount ichida to'liq o'quv ekotizimi
          </h2>
          <p className="mt-4 text-ink-600 dark:text-chalk-300">
            Har bir modul bir-biri bilan bog'langan — video darsdan test, uy vazifasi va sertifikatgacha, hammasi AI tomonidan kuzatib boriladi.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {MODULES.map((m) => (
            <div key={m.code} className="module-card group card-surface p-6 hover:-translate-y-1.5 transition-transform duration-300">
              <div className="flex items-center justify-between mb-8">
                <span className={`flex h-11 w-11 items-center justify-center rounded-xl transition-colors duration-300 ${colorClasses[m.color]}`}>
                  <m.icon size={20} />
                </span>
                <span className="font-mono-num text-[11px] text-ink-400 dark:text-chalk-500">{m.code}</span>
              </div>
              <h3 className="font-display font-semibold text-lg mb-2">{m.title}</h3>
              <p className="text-sm text-ink-500 dark:text-chalk-400 leading-relaxed">{m.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
