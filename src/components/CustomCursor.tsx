import { useEffect, useState } from 'react'
import { motion, useMotionValue, useSpring } from 'framer-motion'

export function CustomCursor() {
  const [enabled] = useState(() => {
    if (typeof window === 'undefined') return false
    const finePointer = window.matchMedia('(pointer: fine)').matches
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    return finePointer && !reduced
  })
  const [label, setLabel] = useState('')
  const [hovered, setHovered] = useState(false)
  const [pressed, setPressed] = useState(false)

  const mouseX = useMotionValue(-200)
  const mouseY = useMotionValue(-200)

  const ringX = useSpring(mouseX, { stiffness: 260, damping: 28, mass: 0.5 })
  const ringY = useSpring(mouseY, { stiffness: 260, damping: 28, mass: 0.5 })
  const glowX = useSpring(mouseX, { stiffness: 90, damping: 24, mass: 0.8 })
  const glowY = useSpring(mouseY, { stiffness: 90, damping: 24, mass: 0.8 })

  useEffect(() => {
    if (!enabled) return
    document.body.classList.add('custom-cursor-active')

    const onMove = (e: MouseEvent) => {
      mouseX.set(e.clientX)
      mouseY.set(e.clientY)
    }

    const onOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null
      if (!target) return
      const labeled = target.closest('[data-cursor-label]') as HTMLElement | null
      const interactive = target.closest('a, button, input, textarea, select, [role="button"]')
      if (labeled) {
        setLabel(labeled.dataset.cursorLabel || '')
        setHovered(true)
      } else if (interactive) {
        setLabel('')
        setHovered(true)
      } else {
        setLabel('')
        setHovered(false)
      }
    }

    const onDown = () => setPressed(true)
    const onUp = () => setPressed(false)

    window.addEventListener('mousemove', onMove, { passive: true })
    window.addEventListener('mouseover', onOver, { passive: true })
    window.addEventListener('mousedown', onDown)
    window.addEventListener('mouseup', onUp)

    return () => {
      document.body.classList.remove('custom-cursor-active')
      window.removeEventListener('mousemove', onMove)
      window.removeEventListener('mouseover', onOver)
      window.removeEventListener('mousedown', onDown)
      window.removeEventListener('mouseup', onUp)
    }
  }, [enabled, mouseX, mouseY])

  if (!enabled) return null

  return (
    <>
      {/* Ambient subtle mouse-following glow */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none fixed top-0 left-0 z-20 h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-[0.12] mix-blend-screen"
        style={{
          x: glowX,
          y: glowY,
          background:
            'radial-gradient(circle, rgba(182,255,0,0.55) 0%, rgba(0,229,255,0.22) 38%, transparent 72%)',
        }}
      />

      {/* Precision center dot */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none fixed top-0 left-0 z-[100] h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#B6FF00]"
        style={{ x: mouseX, y: mouseY }}
        animate={{ scale: pressed ? 0.6 : hovered ? 0.5 : 1 }}
        transition={{ duration: 0.14 }}
      />

      {/* Smooth outer reticle */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none fixed top-0 left-0 z-[99] flex -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border"
        style={{ x: ringX, y: ringY }}
        animate={{
          width: label ? 76 : hovered ? 44 : 30,
          height: label ? 76 : hovered ? 44 : 30,
          borderColor: label
            ? 'rgba(182,255,0,0.9)'
            : hovered
              ? 'rgba(0,229,255,0.85)'
              : 'rgba(182,255,0,0.45)',
          backgroundColor: label ? 'rgba(5,5,5,0.78)' : 'rgba(5,5,5,0)',
          scale: pressed ? 0.88 : 1,
        }}
        transition={{ duration: 0.18, ease: 'easeOut' }}
      >
        {label && (
          <span className="font-mono text-[9px] font-semibold tracking-[0.18em] text-[#B6FF00] uppercase">
            {label}
          </span>
        )}
      </motion.div>
    </>
  )
}
