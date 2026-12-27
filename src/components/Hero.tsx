import { lazy, Suspense, useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowDownRight, ArrowUpRight, Terminal } from 'lucide-react'
import { heroRoles, heroTerminalLines } from '../data/portfolioData'
import { siteConfig } from '../data/siteConfig'
import { MagneticButton } from './MagneticButton'

const HeroScene = lazy(() =>
  import('./HeroScene').then((mod) => ({ default: mod.HeroScene })),
)

interface HeroProps {
  ready: boolean
}

export function Hero({ ready }: HeroProps) {
  const [reduced] = useState(() =>
    typeof window !== 'undefined'
      ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
      : false,
  )
  const [roleIndex, setRoleIndex] = useState(0)
  const [typedRole, setTypedRole] = useState<string>(heroRoles[0])
  const [isDeleting, setIsDeleting] = useState(false)
  const [visibleLines, setVisibleLines] = useState(reduced ? heroTerminalLines.length : 0)
  const [currentLineChars, setCurrentLineChars] = useState(0)

  // Role typewriter cycle
  useEffect(() => {
    if (reduced) return

    const full = heroRoles[roleIndex]
    let timeout: number

    if (!isDeleting && typedRole.length < full.length) {
      timeout = window.setTimeout(() => {
        setTypedRole(full.slice(0, typedRole.length + 1))
      }, 48)
    } else if (!isDeleting && typedRole.length === full.length) {
      timeout = window.setTimeout(() => setIsDeleting(true), 1750)
    } else if (isDeleting && typedRole.length > 0) {
      timeout = window.setTimeout(() => {
        setTypedRole(full.slice(0, typedRole.length - 1))
      }, 26)
    } else {
      timeout = window.setTimeout(() => {
        setIsDeleting(false)
        setRoleIndex((prev) => (prev + 1) % heroRoles.length)
      }, 120)
    }

    return () => window.clearTimeout(timeout)
  }, [typedRole, isDeleting, roleIndex, reduced])

  // Simulated init terminal typing
  useEffect(() => {
    if (!ready || reduced) return
    if (visibleLines >= heroTerminalLines.length) return
    const line = heroTerminalLines[visibleLines]

    if (currentLineChars < line.length) {
      const id = window.setTimeout(() => setCurrentLineChars((c) => c + 1), 24)
      return () => window.clearTimeout(id)
    } else {
      const id = window.setTimeout(() => {
        setVisibleLines((l) => l + 1)
        setCurrentLineChars(0)
      }, 260)
      return () => window.clearTimeout(id)
    }
  }, [ready, reduced, visibleLines, currentLineChars])

  const marqueeItems = [
    'BUILDING',
    'BREAKING',
    'SECURING',
    'INNOVATING',
    'ANONMINT',
    'KARIM SHAIKH',
    'PYTHON × FULL-STACK',
    'CYBERSECURITY',
  ]

  return (
    <section
      id="hero"
      className="relative flex min-h-[100svh] flex-col justify-between overflow-hidden bg-[#050505] pt-28 pb-0 sm:pt-32"
    >
      {/* Background grid & radial atmospheric lighting */}
      <div className="bg-cyber-grid mask-radial-fade pointer-events-none absolute inset-0 opacity-70" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 left-[-10%] h-[520px] w-[520px] rounded-full bg-[#B6FF00]/[0.06] blur-[120px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-[-8%] bottom-12 h-[480px] w-[480px] rounded-full bg-[#00E5FF]/[0.06] blur-[120px]"
      />

      {/* Lazy-loaded interactive Three.js 3D core */}
      <Suspense fallback={null}>
        <HeroScene />
      </Suspense>

      {/* Main hero container */}
      <div className="relative z-10 mx-auto grid w-full max-w-7xl flex-1 grid-cols-1 items-center gap-10 px-5 pb-12 sm:px-8 lg:grid-cols-12 lg:gap-8">
        {/* Left editorial column */}
        <div className="lg:col-span-8">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={ready ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.55, delay: 0.05 }}
            className="mb-6 inline-flex items-center gap-3 rounded-full border border-white/10 bg-[#0A0A0D]/80 px-4 py-1.5 backdrop-blur-md"
          >
            <span className="h-2 w-2 rounded-full bg-[#B6FF00] shadow-[0_0_10px_#B6FF00]" />
            <span className="font-mono text-[10px] tracking-[0.24em] text-[#D7DDE8] uppercase sm:text-[11px]">
              {siteConfig.brand} · {siteConfig.tagline}
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 34 }}
            animate={ready ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.72, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
            className="font-display text-[clamp(2.8rem,8.4vw,6.8rem)] leading-[0.94] font-bold tracking-[-0.04em] text-white"
          >
            HELLO, I&apos;M
            <br />
            <span className="text-[#B6FF00] text-lime-glow">KARIM</span>
            <span className="text-[#00E5FF]">.</span>
          </motion.h1>

          {/* Animated Role Typewriter Sequence */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={ready ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.25 }}
            className="mt-6 flex min-h-[2.4rem] items-center gap-3 font-mono text-sm sm:text-lg md:text-xl"
          >
            <span className="text-[#00E5FF]">&gt;</span>
            <span className="tracking-wide text-[#F3F6FA]">
              {typedRole}
              <span className="animate-blink ml-1 inline-block h-[1.15em] w-[2px] translate-y-[2px] bg-[#B6FF00]" />
            </span>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={ready ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.34 }}
            className="mt-6 max-w-2xl text-base leading-relaxed text-[#A5AEBE] sm:text-lg"
          >
            I build intelligent applications, explore security vulnerabilities, and engineer
            solutions that make technology smarter and more secure.
          </motion.p>

          {/* Primary magnetic CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={ready ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.44 }}
            className="mt-9 flex flex-wrap items-center gap-4"
          >
            <MagneticButton
              href="#projects"
              cursorLabel="VIEW"
              className="group inline-flex items-center gap-2.5 rounded-full bg-[#B6FF00] px-7 py-3.5 font-mono text-xs font-bold tracking-[0.18em] text-[#050505] uppercase shadow-[0_0_32px_-6px_rgba(182,255,0,0.55)] transition hover:bg-[#c8ff3d]"
            >
              <span>[ EXPLORE MY WORK ]</span>
              <ArrowDownRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
            </MagneticButton>

            <MagneticButton
              href="#contact"
              cursorLabel="CONNECT"
              className="group glass-panel inline-flex items-center gap-2.5 rounded-full px-7 py-3.5 font-mono text-xs font-semibold tracking-[0.18em] text-white uppercase transition hover:border-[#00E5FF]/60 hover:text-[#00E5FF]"
            >
              <span>[ LET&apos;S CONNECT ]</span>
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </MagneticButton>
          </motion.div>
        </div>

        {/* Right floating simulated initialization terminal */}
        <motion.div
          initial={{ opacity: 0, y: 28, scale: 0.96 }}
          animate={ready ? { opacity: 1, y: 0, scale: 1 } : {}}
          transition={{ duration: 0.72, delay: 0.52, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-4 lg:self-end"
        >
          <div className="glass-panel-strong relative overflow-hidden rounded-2xl border border-white/12 p-5 shadow-[0_24px_60px_-20px_rgba(0,0,0,0.85)]">
            {/* Corner reticle accents */}
            <span className="pointer-events-none absolute top-0 left-0 h-3 w-3 border-t-2 border-l-2 border-[#B6FF00]" />
            <span className="pointer-events-none absolute right-0 bottom-0 h-3 w-3 border-r-2 border-b-2 border-[#00E5FF]" />

            <div className="mb-4 flex items-center justify-between border-b border-white/[0.08] pb-3">
              <div className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
                <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#B6FF00]/70" />
              </div>
              <div className="flex items-center gap-1.5 font-mono text-[10px] tracking-[0.18em] text-[#98A0B0] uppercase">
                <Terminal className="h-3 w-3 text-[#00E5FF]" />
                <span>init.sh</span>
              </div>
            </div>

            <div className="min-h-[126px] space-y-2 font-mono text-xs leading-relaxed sm:text-[13px]">
              {heroTerminalLines.map((line, i) => {
                if (i > visibleLines) return null
                const text = i === visibleLines ? line.slice(0, currentLineChars) : line
                const isOnline = line.includes('ONLINE')
                const isStatus = line.includes('Status:')
                return (
                  <p
                    key={line}
                    className={
                      isOnline
                        ? 'text-[#B6FF00]'
                        : isStatus
                          ? 'text-[#00E5FF]'
                          : 'text-[#C6CDD9]'
                    }
                  >
                    {text}
                    {i === visibleLines && visibleLines < heroTerminalLines.length && (
                      <span className="animate-blink ml-0.5 inline-block h-3.5 w-1.5 translate-y-[2px] bg-[#B6FF00]" />
                    )}
                  </p>
                )
              })}
              {visibleLines >= heroTerminalLines.length && (
                <p className="pt-1 text-[#606878]">
                  anonmint@core:~$ <span className="animate-blink inline-block h-3.5 w-1.5 translate-y-[2px] bg-[#B6FF00]" />
                </p>
              )}
            </div>

            <div className="mt-4 flex items-center justify-between border-t border-white/[0.08] pt-3 font-mono text-[10px] tracking-[0.16em] text-[#606878] uppercase">
              <span>{siteConfig.locationLabel}</span>
              <span className="text-[#B6FF00]">READY</span>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Smooth scroll cue + architectural ticker strip */}
      <div className="relative z-10 w-full">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 pb-4 sm:px-8">
          <a
            href="#about"
            className="group inline-flex items-center gap-3 font-mono text-[10px] tracking-[0.24em] text-[#98A0B0] uppercase transition hover:text-[#B6FF00]"
          >
            <span className="relative flex h-7 w-4 justify-center rounded-full border border-white/20 pt-1.5 group-hover:border-[#B6FF00]/60">
              <motion.span
                animate={{ y: [0, 8, 0], opacity: [1, 0.25, 1] }}
                transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
                className="h-1.5 w-0.5 rounded-full bg-[#B6FF00]"
              />
            </span>
            <span>Scroll to explore</span>
          </a>

          <span className="hidden font-mono text-[10px] tracking-[0.22em] text-[#606878] uppercase sm:inline">
            SYS.COORD // 00—08
          </span>
        </div>

        {/* Full-width subtle kinetic band */}
        <div className="overflow-hidden border-y border-white/[0.07] bg-[#08090C]/90 py-3">
          <div className="animate-marquee flex w-max items-center gap-8 whitespace-nowrap">
            {[...marqueeItems, ...marqueeItems].map((item, idx) => (
              <span
                key={`${item}-${idx}`}
                className="inline-flex items-center gap-8 font-mono text-[11px] tracking-[0.28em] text-[#98A0B0] uppercase"
              >
                <span className={idx % 2 === 0 ? 'text-white/80' : 'text-[#B6FF00]/80'}>
                  {item}
                </span>
                <span className="h-1 w-1 rounded-full bg-[#00E5FF]/70" />
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
