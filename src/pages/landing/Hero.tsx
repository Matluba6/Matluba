import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowUpRight, Sparkles, PlayCircle } from 'lucide-react'
import gsap from 'gsap'
import NeuralGraph from '../../components/three/NeuralGraph.jsx'

const DEMO_EXCHANGE = [
  { role: 'student', text: 'Transformer qanday ishlaydi, sodda tilda tushuntir?' },
  { role: 'ai', text: 'Tasavvur qil: har bir so\'z boshqa so\'zlarga "e\'tibor" qaratadi va shu orqali ma\'noni tushunadi — bu "attention" deyiladi.' },
]

export default function Hero() {
  const heroRef = useRef(null)
  const [visibleChars, setVisibleChars] = useState(0)
  const [phase, setPhase] = useState(0) // 0: user msg, 1: ai typing, 2: ai msg revealed

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } })
      tl.fromTo('.hero-eyebrow', { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.6 })
        .fromTo('.hero-title span', { opacity: 0, y: 40, rotateX: 40 }, { opacity: 1, y: 0, rotateX: 0, duration: 0.8, stagger: 0.08 }, '-=0.3')
        .fromTo('.hero-sub', { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.6 }, '-=0.4')
        .fromTo('.hero-cta', { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.6, stagger: 0.1 }, '-=0.4')
        .fromTo('.hero-graph', { opacity: 0, scale: 0.85 }, { opacity: 1, scale: 1, duration: 1.2 }, '-=0.8')
        .fromTo('.hero-card', { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.7 }, '-=0.6')
    }, heroRef)
    return () => ctx.revert()
  }, [])

  // Typing simulation loop for the floating AI demo card
  useEffect(() => {
    let timeout
    const aiText = DEMO_EXCHANGE[1].text
    if (phase === 0) {
      timeout = setTimeout(() => setPhase(1), 1200)
    } else if (phase === 1) {
      if (visibleChars < aiText.length) {
        timeout = setTimeout(() => setVisibleChars((c) => c + 2), 25)
      } else {
        timeout = setTimeout(() => {
          setPhase(0)
          setVisibleChars(0)
        }, 3200)
      }
    }
    return () => clearTimeout(timeout)
  }, [phase, visibleChars])

  return (
    <section ref={heroRef} className="relative overflow-hidden pt-40 pb-24 sm:pt-48 sm:pb-32">
      <div className="absolute inset-0 bg-grid [mask-image:radial-gradient(ellipse_60%_60%_at_50%_20%,black,transparent)]" />
      <div className="absolute -top-40 right-0 h-[560px] w-[560px] rounded-full bg-signal-500/20 blur-[120px]" />
      <div className="absolute top-40 -left-20 h-[400px] w-[400px] rounded-full bg-ember-500/10 blur-[100px]" />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 grid lg:grid-cols-[1.1fr_0.9fr] gap-12 items-center">
        <div>
          <div className="hero-eyebrow inline-flex items-center gap-2 rounded-full border border-signal-500/30 bg-signal-500/5 px-4 py-1.5 mb-6">
            <Sparkles size={14} className="text-signal-500" />
            <span className="eyebrow">AI yordamida ishlaydi</span>
          </div>

          <h1 className="hero-title font-display text-5xl sm:text-6xl lg:text-[4rem] font-semibold leading-[1.05] tracking-tight [perspective:800px]">
            <span className="inline-block">Sizning</span>{' '}
            <span className="inline-block text-gradient">shaxsiy</span>{' '}
            <span className="inline-block">AI</span>{' '}
            <span className="inline-block">o'qituvchingiz</span>{' '}
            <span className="inline-block">hech qachon</span>{' '}
            <span className="inline-block">uxlamaydi.</span>
          </h1>

          <p className="hero-sub mt-6 text-lg text-ink-600 dark:text-chalk-300 max-w-lg">
            Nova — video darslar, testlar, uy vazifalari va jonli mashg'ulotlarni yagona AI ekotizimida birlashtirgan ta'lim platformasi. Har bir savolingizga soniyalarda javob oling.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <Link to="/register" className="hero-cta btn-primary">
              Bepul o'rganishni boshlang <ArrowUpRight size={16} />
            </Link>
            <a href="#modules" className="hero-cta btn-secondary">
              <PlayCircle size={16} /> Imkoniyatlarni ko'rish
            </a>
          </div>

          <div className="hero-cta mt-10 flex items-center gap-6 text-sm text-ink-500 dark:text-chalk-400">
            <div className="flex -space-x-3">
              {['Madina', 'Otabek', 'Kamola', 'Diyor'].map((s) => (
                <img key={s} src={`https://api.dicebear.com/9.x/notionists/svg?seed=${s}`} className="h-9 w-9 rounded-full border-2 border-chalk-50 dark:border-ink-900 bg-signal-500/10" alt="" />
              ))}
            </div>
            <p><span className="font-mono-num font-semibold text-ink-900 dark:text-white">8,600+</span> o'quvchi allaqachon o'rganmoqda</p>
          </div>
        </div>

        <div className="relative h-[420px] sm:h-[480px]">
          <div className="hero-graph absolute inset-0">
            <NeuralGraph className="h-full w-full" />
          </div>

          <div className="hero-card glass absolute bottom-2 left-1/2 -translate-x-1/2 sm:left-auto sm:translate-x-0 sm:-right-2 w-[280px] sm:w-[300px] rounded-2xl p-4 shadow-card">
            <div className="flex items-center gap-2 mb-3">
              <span className="h-6 w-6 rounded-full bg-signal-500 flex items-center justify-center">
                <Sparkles size={12} className="text-white" />
              </span>
              <p className="text-xs font-semibold font-display">AI O'qituvchi</p>
              <span className="ml-auto h-1.5 w-1.5 rounded-full bg-teal-500 animate-pulseSlow" />
            </div>
            <div className="space-y-2.5">
              <div className="ml-auto max-w-[85%] rounded-xl rounded-tr-sm bg-signal-500 text-white text-[11.5px] px-3 py-2 leading-snug">
                {DEMO_EXCHANGE[0].text}
              </div>
              <div className="max-w-[90%] rounded-xl rounded-tl-sm bg-chalk-100 dark:bg-ink-700 text-ink-800 dark:text-chalk-100 text-[11.5px] px-3 py-2 leading-snug min-h-[2.2rem]">
                {phase === 0 ? (
                  <span className="flex gap-1 py-1">
                    <span className="typing-dot h-1.5 w-1.5 rounded-full bg-ink-400 dark:bg-chalk-400 inline-block" />
                    <span className="typing-dot h-1.5 w-1.5 rounded-full bg-ink-400 dark:bg-chalk-400 inline-block" />
                    <span className="typing-dot h-1.5 w-1.5 rounded-full bg-ink-400 dark:bg-chalk-400 inline-block" />
                  </span>
                ) : (
                  DEMO_EXCHANGE[1].text.slice(0, visibleChars)
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
