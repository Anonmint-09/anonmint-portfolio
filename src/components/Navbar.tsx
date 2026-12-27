import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import { AnonmintLogo } from './AnonmintLogo'

const navLinks = [
  { label: 'About', href: '#about', code: '01' },
  { label: 'Arsenal', href: '#arsenal', code: '02' },
  { label: 'Projects', href: '#projects', code: '03' },
  { label: 'Lab', href: '#lab', code: '04' },
  { label: 'Credentials', href: '#certifications', code: '05' },
  { label: 'Journey', href: '#journey', code: '06' },
  { label: 'Contact', href: '#contact', code: '07' },
]

export function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [istTime, setIstTime] = useState('')

  useEffect(() => {
    const updateTime = () => {
      try {
        const formatted = new Intl.DateTimeFormat('en-IN', {
          timeZone: 'Asia/Kolkata',
          hour: '2-digit',
          minute: '2-digit',
          hour12: false,
        }).format(new Date())
        setIstTime(`${formatted} IST`)
      } catch {
        setIstTime('ONLINE')
      }
    }
    updateTime()
    const id = window.setInterval(updateTime, 15000)
    return () => window.clearInterval(id)
  }, [])

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    return () => {
      document.body.style.overflow = ''
    }
  }, [menuOpen])

  return (
    <>
      <header
        className={`fixed top-0 right-0 left-0 z-50 transition-all duration-500 ${
          scrolled ? 'px-3 pt-3 sm:px-6' : 'px-4 pt-5 sm:px-8'
        }`}
      >
        <div
          className={`mx-auto flex max-w-7xl items-center justify-between transition-all duration-500 ${
            scrolled
              ? 'glass-panel-strong rounded-full px-4 py-2.5 shadow-[0_12px_40px_-14px_rgba(0,0,0,0.9)] sm:px-6'
              : 'rounded-full border border-transparent px-1 py-1.5'
          }`}
        >
          <a
            href="#hero"
            aria-label="ANONMINT Home"
            className="focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B6FF00]"
          >
            <AnonmintLogo className="h-8 w-8 sm:h-9 sm:w-9" showWordmark />
          </a>

          {/* Desktop nav */}
          <nav aria-label="Primary navigation" className="hidden items-center gap-1 lg:flex">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="group relative rounded-full px-3.5 py-2 font-mono text-[11px] tracking-[0.14em] text-[#98A0B0] uppercase transition hover:text-white"
              >
                <span className="mr-1 text-[#B6FF00]/0 transition group-hover:text-[#B6FF00]">
                  /
                </span>
                {link.label}
              </a>
            ))}
          </nav>

          {/* Status & mobile trigger */}
          <div className="flex items-center gap-3">
            <div className="hidden items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3 py-1.5 font-mono text-[10px] tracking-[0.16em] text-[#98A0B0] sm:inline-flex">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#B6FF00] shadow-[0_0_8px_#B6FF00]" />
              <span>{istTime || 'ONLINE'}</span>
            </div>

            <button
              type="button"
              onClick={() => setMenuOpen((v) => !v)}
              aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={menuOpen}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/12 bg-white/[0.04] text-white transition hover:border-[#B6FF00]/60 hover:text-[#B6FF00] lg:hidden"
            >
              {menuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Fullscreen Drawer */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-[60] flex flex-col justify-between bg-[#050505]/96 px-6 py-6 backdrop-blur-2xl lg:hidden"
          >
            <div className="bg-cyber-grid pointer-events-none absolute inset-0 opacity-40" />

            <div className="relative flex items-center justify-between">
              <AnonmintLogo className="h-9 w-9" showWordmark />
              <button
                type="button"
                onClick={() => setMenuOpen(false)}
                aria-label="Close navigation menu"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-white hover:border-[#B6FF00] hover:text-[#B6FF00]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <nav aria-label="Mobile navigation" className="relative my-auto flex flex-col gap-3">
              {navLinks.map((link, idx) => (
                <motion.a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  initial={{ opacity: 0, x: -24 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.05 * idx, duration: 0.35 }}
                  className="group flex items-baseline justify-between border-b border-white/[0.08] py-3"
                >
                  <span className="font-display text-3xl font-bold tracking-tight text-white transition group-hover:text-[#B6FF00]">
                    {link.label}
                  </span>
                  <span className="font-mono text-xs tracking-[0.2em] text-[#00E5FF]">
                    {link.code}
                  </span>
                </motion.a>
              ))}
            </nav>

            <div className="relative flex items-center justify-between font-mono text-[10px] tracking-[0.2em] text-[#98A0B0] uppercase">
              <span>Building. Breaking. Securing.</span>
              <span className="text-[#B6FF00]">ONLINE</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
