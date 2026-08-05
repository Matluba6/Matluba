import { LayoutDashboard, BookOpen, Users, HelpCircle, ClipboardCheck, Radio, BarChart3 } from 'lucide-react'

export const adminNav = [
  { to: '/admin', label: 'Boshqaruv paneli', icon: LayoutDashboard, end: true },
  { to: '/admin/courses', label: 'Kurslar', icon: BookOpen },
  { to: '/admin/students', label: 'O\'quvchilar', icon: Users },
  { to: '/admin/quizzes', label: 'Testlar', icon: HelpCircle },
  { to: '/admin/homework', label: 'Uy vazifalari', icon: ClipboardCheck },
  { to: '/admin/live', label: 'Jonli darslar', icon: Radio },
  { to: '/admin/analytics', label: 'Analitika', icon: BarChart3 },
]
