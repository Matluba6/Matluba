import { useEffect, useRef, useState } from 'react'
import { Send, Sparkles, User } from 'lucide-react'

// Simple local "AI" responder — keyword-matched canned answers with a
// simulated typing/streaming effect. No network calls are made; this keeps
// the demo fully functional offline. Swap `generateReply` for a real API
// call (e.g. to your backend proxy for the Anthropic API) to go live.
function generateReply(message, mode) {
  const lower = message.toLowerCase()
  if (mode === 'teacher') {
    if (lower.includes('transformer') || lower.includes('attention')) {
      return 'Transformer arxitekturasida har bir so\'z jumladagi barcha boshqa so\'zlarga "diqqat" (attention) orqali bog\'lanadi. Bu modelga uzoq masofadagi bog\'liqliklarni ham tushunish imkonini beradi. Xohlasangiz, buni oddiy misol bilan chuqurroq tushuntirib beray.'
    }
    if (lower.includes('test') || lower.includes('savol')) {
      return 'Albatta! Ushbu mavzu bo\'yicha 3 ta test savoli tayyorladim: 1) Asosiy tushuncha nima? 2) Qanday ishlatiladi? 3) Qaysi holatda noto\'g\'ri qo\'llaniladi? Har birini birma-bir muhokama qilaylikmi?'
    }
    if (lower.includes('rahmat')) {
      return 'Arzimaydi! Yana savollaringiz bo\'lsa, istalgan vaqtda so\'rashingiz mumkin — men doim shu yerdaman.'
    }
    return 'Yaxshi savol! Keling, buni bosqichma-bosqich ko\'rib chiqamiz: avval asosiy tushunchani, so\'ng amaliy misolni ko\'ramiz. Qaysi qismidan boshlaylik?'
  }
  // general ai-chat mode
  if (lower.includes('topshiriq') || lower.includes('vazifa')) {
    return 'Sizda hozircha 2 ta bajarilmagan uy vazifasi bor: "Neyron tarmoq diagrammasi" (22-iyul) va "CSV faylni tahlil qilish" (30-iyul). Birinchisidan boshlashni tavsiya qilaman.'
  }
  if (lower.includes('sertifikat')) {
    return 'Sertifikat olish uchun kursning barcha darslarini tugatib, yakuniy testdan kamida 70% ball to\'plashingiz kerak. Hozirda "Sun\'iy intellekt asoslari" kursida 68% progressingiz bor — deyarli tayyor!'
  }
  if (lower.includes('kurs') && (lower.includes('keyin') || lower.includes('tavsiya'))) {
    return 'Sizning progress tahliliga ko\'ra, "Frontend" ko\'nikmalaringiz yaxshi rivojlanmoqda. Keyingi qadam sifatida "Ma\'lumotlar tahlili va vizualizatsiya" kursini tavsiya qilaman — bu AI bilimlaringizni amaliyotga tatbiq etishga yordam beradi.'
  }
  return 'Tushunarli. Sizga eng mos yordamni berish uchun aniqroq yozib bera olasizmi — masalan, qaysi kurs yoki mavzu haqida gap ketmoqda?'
}

export default function ChatWindow({ mode = 'teacher', initialMessages = [], suggestions = [], accentColor = 'signal' }) {
  const [messages, setMessages] = useState(initialMessages)
  const [input, setInput] = useState('')
  const [typing, setTyping] = useState(false)
  const endRef = useRef(null)

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, typing])

  const send = (text) => {
    const content = (text ?? input).trim()
    if (!content) return
    setMessages((prev) => [...prev, { role: 'user', text: content }])
    setInput('')
    setTyping(true)
    setTimeout(() => {
      setTyping(false)
      setMessages((prev) => [...prev, { role: 'ai', text: generateReply(content, mode) }])
    }, 900 + Math.random() * 700)
  }

  return (
    <div className="card-surface flex flex-col h-[calc(100vh-14rem)] min-h-[420px]">
      <div className="flex-1 overflow-y-auto p-5 sm:p-6 space-y-5">
        {messages.length === 0 && (
          <div className="h-full flex flex-col items-center justify-center text-center px-6">
            <span className={`flex h-14 w-14 items-center justify-center rounded-2xl mb-4 ${accentColor === 'ember' ? 'bg-ember-500/10 text-ember-500' : 'bg-signal-500/10 text-signal-500'}`}>
              <Sparkles size={24} />
            </span>
            <p className="text-ink-500 dark:text-chalk-400 max-w-sm text-sm">
              Savolingizni yozing yoki quyidagi takliflardan birini tanlang.
            </p>
          </div>
        )}
        {messages.map((m, i) => (
          <div key={i} className={`flex gap-3 ${m.role === 'user' ? 'flex-row-reverse' : ''}`}>
            <span className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full ${
              m.role === 'user' ? 'bg-ink-900/10 dark:bg-white/10' : accentColor === 'ember' ? 'bg-ember-500 text-white' : 'bg-signal-500 text-white'
            }`}>
              {m.role === 'user' ? <User size={14} /> : <Sparkles size={14} />}
            </span>
            <div className={`max-w-[80%] sm:max-w-[70%] rounded-2xl px-4 py-3 text-sm leading-relaxed ${
              m.role === 'user'
                ? 'bg-ink-900 dark:bg-white/10 text-white dark:text-chalk-100 rounded-tr-sm'
                : 'bg-chalk-100 dark:bg-ink-700 text-ink-800 dark:text-chalk-100 rounded-tl-sm'
            }`}>
              {m.text}
            </div>
          </div>
        ))}
        {typing && (
          <div className="flex gap-3">
            <span className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-white ${accentColor === 'ember' ? 'bg-ember-500' : 'bg-signal-500'}`}>
              <Sparkles size={14} />
            </span>
            <div className="rounded-2xl rounded-tl-sm bg-chalk-100 dark:bg-ink-700 px-4 py-3.5">
              <span className="flex gap-1">
                <span className="typing-dot h-1.5 w-1.5 rounded-full bg-ink-400 dark:bg-chalk-400 inline-block" />
                <span className="typing-dot h-1.5 w-1.5 rounded-full bg-ink-400 dark:bg-chalk-400 inline-block" />
                <span className="typing-dot h-1.5 w-1.5 rounded-full bg-ink-400 dark:bg-chalk-400 inline-block" />
              </span>
            </div>
          </div>
        )}
        <div ref={endRef} />
      </div>

      {suggestions.length > 0 && messages.length === 0 && (
        <div className="px-5 sm:px-6 pb-3 flex flex-wrap gap-2">
          {suggestions.map((s) => (
            <button key={s} onClick={() => send(s)} className="rounded-full border border-chalk-200 dark:border-white/10 px-3.5 py-2 text-xs font-medium text-ink-600 dark:text-chalk-300 hover:border-signal-500 hover:text-signal-500 transition-colors">
              {s}
            </button>
          ))}
        </div>
      )}

      <form
        onSubmit={(e) => { e.preventDefault(); send() }}
        className="flex items-center gap-2 border-t border-chalk-200 dark:border-white/10 p-4"
      >
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Xabar yozing..."
          className="flex-1 rounded-full bg-chalk-100 dark:bg-ink-700 px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-signal-500/40"
        />
        <button type="submit" className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-white transition-transform hover:scale-105 ${accentColor === 'ember' ? 'bg-ember-500' : 'bg-signal-500'}`}>
          <Send size={16} />
        </button>
      </form>
    </div>
  )
}
