import { LayoutDashboard, BookOpen, Bot, MessagesSquare, ClipboardList, Radio, LineChart, Award } from 'lucide-react'

export const studentNav = [
  { to: '/app', label: 'Boshqaruv paneli', icon: LayoutDashboard, end: true },
  { to: '/app/courses', label: 'Video kurslar', icon: BookOpen },
  { to: '/app/ai-teacher', label: 'AI O\'qituvchi', icon: Bot },
  { to: '/app/ai-chat', label: 'AI Chat', icon: MessagesSquare },
  { to: '/app/homework', label: 'Uy vazifalari', icon: ClipboardList },
  { to: '/app/live', label: 'Jonli darslar', icon: Radio },
  { to: '/app/analytics', label: 'Progress tahlili', icon: LineChart },
  { to: '/app/certificates', label: 'Sertifikatlar', icon: Award },
]
