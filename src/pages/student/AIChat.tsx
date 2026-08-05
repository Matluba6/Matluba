import { MessageCircle } from 'lucide-react'
import ChatWindow from '../../components/ui/ChatWindow.jsx'
import { useData } from '../../contexts/DataContext.jsx'

export default function AIChat() {
  const { aiChatSuggestions } = useData()
  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-ember-500/10 text-ember-500">
          <MessageCircle size={20} />
        </span>
        <div>
          <p className="eyebrow">Umumiy yordamchi</p>
          <h1 className="font-display text-xl sm:text-2xl font-semibold">AI Chat</h1>
        </div>
      </div>
      <p className="text-sm text-ink-500 dark:text-chalk-400 -mt-3">
        Platformadan foydalanish, o'quv rejasi yoki umumiy savollaringiz uchun so'rang.
      </p>

      <ChatWindow mode="general" suggestions={aiChatSuggestions} accentColor="ember" />
    </div>
  )
}
