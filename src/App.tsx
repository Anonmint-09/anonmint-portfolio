import { useCallback, useEffect, useState } from 'react'
import { MotionConfig } from 'framer-motion'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis from 'lenis'
import { About } from './components/About'
import { Arsenal } from './components/Arsenal'
import { Certifications } from './components/Certifications'
import { Contact } from './components/Contact'
import { CustomCursor } from './components/CustomCursor'
import { Footer } from './components/Footer'
import { GitHubShowcase } from './components/GitHubShowcase'
import { Hero } from './components/Hero'
import { Journey } from './components/Journey'
import { Navbar } from './components/Navbar'
import { Preloader } from './components/Preloader'
import { Projects } from './components/Projects'
import { ScrollProgressRail } from './components/ScrollProgressRail'
import { SecurityLab } from './components/SecurityLab'

gsap.registerPlugin(ScrollTrigger)

export function App() {
  const [preloaderDone, setPreloaderDone] = useState(false)

  const handlePreloaderComplete = useCallback(() => {
    setPreloaderDone(true)
  }, [])

  // Smooth scrolling via Lenis synced cleanly with GSAP ScrollTrigger
  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduced) return

    const lenis = new Lenis({
      duration: 1.12,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    })

    lenis.on('scroll', ScrollTrigger.update)

    const raf = (time: number) => {
      lenis.raf(time * 1000)
    }

    gsap.ticker.add(raf)
    gsap.ticker.lagSmoothing(0)

    // Smooth anchor navigation
    const handleAnchorClick = (e: MouseEvent) => {
      const target = (e.target as HTMLElement | null)?.closest('a[href^="#"]') as
        | HTMLAnchorElement
        | null
      if (!target) return
      const href = target.getAttribute('href')
      if (!href || href === '#') return
      const el = document.querySelector(href)
      if (el) {
        e.preventDefault()
        lenis.scrollTo(el as HTMLElement, { offset: -20 })
      }
    }

    document.addEventListener('click', handleAnchorClick)

    return () => {
      document.removeEventListener('click', handleAnchorClick)
      gsap.ticker.remove(raf)
      lenis.destroy()
    }
  }, [])

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-[#050505] text-white">
        {/* Subtle full-screen film grain */}
        <div
          aria-hidden="true"
          className="bg-noise pointer-events-none fixed inset-0 z-[80]"
        />

        <Preloader onComplete={handlePreloaderComplete} />
        <CustomCursor />
        <ScrollProgressRail />
        <Navbar />

        <main>
          <Hero ready={preloaderDone} />
          <About />
          <Arsenal />
          <Projects />
          <SecurityLab />
          <Certifications />
          <Journey />
          <GitHubShowcase />
          <Contact />
        </main>

        <Footer />
      </div>
    </MotionConfig>
  )
}

export default App
