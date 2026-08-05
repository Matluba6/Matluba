import Logo from '../../components/layout/Logo.jsx'
import { FaTelegram,
  FaInstagram ,
  FaFacebook,
  FaGithub 
  } from "react-icons/fa";

export default function LandingFooter() {
  return (
    <footer className="border-t border-chalk-200 dark:border-white/5 mt-32">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-14 grid grid-cols-2 md:grid-cols-4 gap-10">
        <div className="col-span-2">
          <Logo />
          <p className="mt-4 text-sm text-ink-500 dark:text-chalk-400 max-w-xs">
            Nova — sun'iy intellekt yordamida shaxsiylashtirilgan ta'lim tajribasini yaratuvchi platforma.
          </p>
        </div>
        <div>
          <p className="eyebrow mb-3">Platforma</p>
          <ul className="space-y-2 text-sm text-ink-600 dark:text-chalk-300">
            <li><a href="#modules" className="hover:text-signal-500 transition-colors">Modullar</a></li>
            <li><a href="#how" className="hover:text-signal-500 transition-colors">Qanday ishlaydi</a></li>
            <li><a href="#pricing" className="hover:text-signal-500 transition-colors">Narxlar</a></li>
          </ul>
        </div>
        <div>
          <p className="eyebrow mb-3">Kompaniya</p>
          <ul className="space-y-2 text-sm text-ink-600 dark:text-chalk-300">
            <li><a href="#" className="hover:text-signal-500 transition-colors">Biz haqimizda</a></li>
            <li><a href="#" className="hover:text-signal-500 transition-colors">Bog'lanish</a></li>
            <li><a href="#" className="hover:text-signal-500 transition-colors">Blog</a></li>
          </ul>
        </div> 
      </div>

      <div className='flex items-center justify-center text-3xl gap-5 mt-6 '>
           <a href="https://t.me/nova_lms" 
           className='flex h-12 w-12 items-center justify-center rounded-full bg-slate-100 dark:bg-slate-800 text-blue-500 transition-all duration-300 hover:-translate-y-1 hover:scale-110  hover:bg-blue-500 hover:text-white hover:shadow-lg hover:shadow-blue-500/40'><FaTelegram /></a>
        
         <a href="https://www.instagram.com/nova_lms"
         className='flex h-12 w-12 items-center justify-center rounded-full bg-slate-100 dark:bg-slate-800 text-pink-500 transition-all duration-300 hover:-translate-y-1 hover:scale-110  hover:bg-gradient-to-r hover:from-pink-500 hover:to-orange-500 hover:text-white hover:shadow-lg hover:shadow-pink-500/40'
         >
          <FaInstagram />
         </a>

           <a href="http://facebook.com/nova_lms"
           className='flex h-12 w-12 items-center justify-center rounded-full bg-slate-100 dark:bg-slate-800 text-blue-700 transition-all duration-300  hover:-translate-y-1 hover:scale-110 hover:bg-blue-700 hover:text-white hover:shadow-lg hover:shadow-blue-950/40'
           >
            <FaFacebook />
           </a>

          <a href="https://github.com/nova-lms"
          className='flex h-12 w-12 items-center justify-center rounded-full bg-slate-100  dark:bg-slate-800 text-gray-800 dark:text-white transition-all duration-300 hover:-translate-y-1 hover:scale-110 hover:bg-gray-900 hover:text-white hover:shadow-lg hover:shadow-gray-800/40'
          >
             <FaGithub/>
          </a>
        </div>

      <div className="border-t border-chalk-200 dark:border-white/5 py-6 text-center text-xs text-ink-400 dark:text-chalk-500 font-mono-num mt-10">
        © 2026 Nova LMS. Barcha huquqlar himoyalangan.
      </div>
    </footer>
  )
}
