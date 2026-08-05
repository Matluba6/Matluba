import LandingNav from './LandingNav.jsx'
import Hero from './Hero.jsx'
import Modules from './Modules.jsx'
import HowItWorks from './HowItWorks.jsx'
import Stats from './Stats.jsx'
import Testimonials from './Testimonials.jsx'
import Pricing from './Pricing.jsx'
import CTA from './CTA.jsx'
import LandingFooter from './LandingFooter.jsx'

export default function Landing() {
  return (
    <div className="min-h-screen bg-chalk-50 dark:bg-ink-900 text-ink-900 dark:text-chalk-100 transition-colors duration-300 overflow-x-hidden">
      <LandingNav />
      <Hero />
      <Modules />
      <Stats />
      <HowItWorks />
      <Testimonials />
      <Pricing />
      <CTA />
      <LandingFooter />
    </div>
  )
}
