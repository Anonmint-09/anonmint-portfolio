import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { AnonmintLogo } from './AnonmintLogo'

interface PreloaderProps {
  onComplete: () => void
}

const bootMessages = [
  'INITIALIZING ANONMINT CORE',
  'MOUNTING SECURITY LAB SANDBOX',
  'LOADING PROJECT ARCHITECTURE',
  'ESTABLISHING VISUAL UPLINK',
]

export function Preloader({ onComplete }: PreloaderProps) {
  const [reduced] = useState(() =>
    typeof window !== 'undefined'
      ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
      : false,
  )
  const [progress, setProgress] = useState(reduced ? 100 : 0)
  const [visible, setVisible] = useState(!reduced)

  useEffect(() => {
    if (reduced) {
      onComplete()
      return
    }

    const start = performance.now()
    const duration = 1550
    let rafId = 0

    const tick = (now: number) => {
      const t = Math.min((now - start) / duration, 1)
      const eased = 1 - Math.pow(1 - t, 3)
      setProgress(Math.round(eased * 100))
      if (t < 1) {
        rafId = requestAnimationFrame(tick)
      } else {
        setTimeout(() => {
          setVisible(false)
          setTimeout(onComplete, 480)
        }, 180)
      }
    }

    rafId = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(rafId)
  }, [onComplete, reduced])

  const skip = () => {
    setVisible(false)
    onComplete()
  }

  const msgIndex = Math.min(Math.floor((progress / 100) * bootMessages.length), bootMessages.length - 1)

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          role="dialog"
          aria-label="Loading ANONMINT portfolio"
          initial={{ opacity: 1 }}
          exit={{
            y: '-100%',
            transition: { duration: 0.72, ease: [0.76, 0, 0.24, 1] },
          }}
          className="fixed inset-0 z-[200] flex flex-col items-center justify-between bg-[#050505] p-6 sm:p-10"
        >
          {/* Subtle grid backdrop */}
          <div className="bg-cyber-grid mask-radial-fade pointer-events-none absolute inset-0 opacity-60" />

          {/* Top bar */}
          <div className="relative flex w-full items-center justify-between font-mono text-[11px] tracking-[0.22em] text-[#98A0B0] uppercase">
            <span>ANONMINT // BOOT SEQUENCE</span>
            <button
              type="button"
              onClick={skip}
              className="rounded border border-white/15 px-3 py-1 text-[10px] tracking-[0.2em] text-white/80 transition hover:border-[#B6FF00]/60 hover:text-[#B6FF00]"
            >
              SKIP
            </button>
          </div>

          {/* Center emblem */}
          <div className="relative flex flex-col items-center">
            <motion.div
              initial={{ scale: 0.78, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
              className="relative"
            >
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 10, repeat: Infinity, ease: 'linear' }}
                className="pointer-events-none absolute -inset-6 rounded-full border border-dashed border-[#B6FF00]/25"
              />
              <motion.div
                animate={{ rotate: -360 }}
                transition={{ duration: 14, repeat: Infinity, ease: 'linear' }}
                className="pointer-events-none absolute -inset-11 rounded-full border border-[#00E5FF]/15"
              />
              <AnonmintLogo className="h-20 w-20 drop-shadow-[0_0_24px_rgba(182,255,0,0.28)]" />
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.45 }}
              className="mt-12 font-display text-3xl font-bold tracking-[0.28em] text-white sm:text-4xl"
            >
              ANON<span className="text-[#B6FF00]">MINT</span>
            </motion.h2>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.32 }}
              className="mt-2 font-mono text-[11px] tracking-[0.25em] text-[#00E5FF] uppercase"
            >
              {bootMessages[msgIndex]}
            </motion.p>
          </div>

          {/* Bottom progress rail */}
          <div className="relative w-full max-w-md">
            <div className="mb-2 flex items-center justify-between font-mono text-[11px] tracking-[0.2em]">
              <span className="text-[#98A0B0]">SYSTEM READINESS</span>
              <span className="font-semibold text-[#B6FF00]">{String(progress).padStart(2, '0')}%</span>
            </div>
            <div className="h-[2px] w-full overflow-hidden rounded-full bg-white/10">
              <motion.div
                className="h-full rounded-full bg-gradient-to-r from-[#B6FF00] via-[#d7ff66] to-[#00E5FF]"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
