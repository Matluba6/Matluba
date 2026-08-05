import { useRef, useEffect } from 'react'
import gsap from 'gsap'
import { Award, Download, Share2, Lock } from 'lucide-react'
import { useData } from '../../contexts/DataContext.jsx'
import { useAuth } from '../../contexts/AuthContext.jsx'

export default function CertificatePage() {
  const { certificates, courses } = useData()
  const { user } = useAuth()
  const ref = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo('.cert-card', { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.6, stagger: 0.1, ease: 'power3.out' })
    }, ref)
    return () => ctx.revert()
  }, [])

  const lockedCourses = courses.filter((c) => c.progress < 100)

  return (
    <div ref={ref} className="space-y-8">
      <div>
        <p className="eyebrow mb-1">Yutuqlar</p>
        <h1 className="font-display text-2xl sm:text-3xl font-semibold">Sertifikatlarim</h1>
      </div>

      {certificates.map((cert) => (
        <div key={cert.id} className="cert-card relative overflow-hidden rounded-3xl bg-ink-900 p-8 sm:p-12">
          <div className="absolute -top-20 -right-20 h-64 w-64 rounded-full bg-signal-500/30 blur-[90px]" />
          <div className="absolute -bottom-20 -left-10 h-56 w-56 rounded-full bg-ember-500/20 blur-[90px]" />
          <div className="relative border border-white/15 rounded-2xl p-8 sm:p-10">
            <div className="flex items-center justify-between mb-10">
              <div className="flex items-center gap-2">
                <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-signal-500/20 text-signal-400">
                  <Award size={18} />
                </span>
                <span className="font-display font-semibold text-white">Nova LMS</span>
              </div>
              <span className="font-mono-num text-xs text-chalk-400">#{cert.credentialId}</span>
            </div>

            <p className="text-center text-chalk-400 text-sm tracking-[0.2em] uppercase">Tugatish sertifikati</p>
            <h2 className="text-center font-display text-2xl sm:text-3xl font-semibold text-white mt-3">{user?.name}</h2>
            <p className="text-center text-chalk-300 mt-2 text-sm">quyidagi kursni muvaffaqiyatli yakunladi</p>
            <p className="text-center font-display text-xl text-signal-400 mt-4">{cert.courseTitle}</p>

            <div className="flex items-center justify-center gap-10 mt-10 text-sm text-chalk-300">
              <div className="text-center">
                <p className="font-mono-num text-white font-semibold">{cert.issuedDate}</p>
                <p className="text-xs mt-1">Berilgan sana</p>
              </div>
              <div className="h-8 w-px bg-white/15" />
              <div className="text-center">
                <p className="font-mono-num text-white font-semibold">{cert.grade}</p>
                <p className="text-xs mt-1">Baho</p>
              </div>
            </div>

            <div className="flex justify-center gap-3 mt-10">
              <button className="btn-primary !px-6"><Download size={15} /> Yuklab olish</button>
              <button className="btn-secondary !border-white/20 !text-white hover:!border-signal-400 hover:!text-signal-400 !px-6">
                <Share2 size={15} /> Ulashish
              </button>
            </div>
          </div>
        </div>
      ))}

      <div>
        <h2 className="font-display font-semibold text-lg mb-4">Qulflangan sertifikatlar</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {lockedCourses.map((c) => (
            <div key={c.id} className="cert-card card-surface p-6 relative overflow-hidden opacity-80">
              <div className="absolute inset-0 backdrop-blur-[2px] bg-white/40 dark:bg-ink-900/50 flex items-center justify-center">
                <Lock size={22} className="text-ink-400 dark:text-chalk-500" />
              </div>
              <p className="font-display font-semibold">{c.title}</p>
              <p className="text-xs text-ink-500 dark:text-chalk-400 mt-1">{c.progress}% tugallandi — sertifikat uchun 100% kerak</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
