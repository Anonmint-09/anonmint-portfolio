import { useEffect, useState } from 'react'
import { motion, useScroll, useSpring } from 'framer-motion'

const trackedSections = [
  { id: 'hero', code: '00' },
  { id: 'about', code: '01' },
  { id: 'arsenal', code: '02' },
  { id: 'projects', code: '03' },
  { id: 'lab', code: '04' },
  { id: 'certifications', code: '05' },
  { id: 'journey', code: '06' },
  { id: 'github', code: '07' },
  { id: 'contact', code: '08' },
]

export function ScrollProgressRail() {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 180, damping: 28, restDelta: 0.001 })
  const [active, setActive] = useState('hero')

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)
        if (visible[0]?.target?.id) {
          setActive(visible[0].target.id)
        }
      },
      { threshold: [0.2, 0.45, 0.7] },
    )

    trackedSections.forEach(({ id }) => {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    })

    return () => observer.disconnect()
  }, [])

  return (
    <>
      {/* Top laser progress bar */}
      <motion.div
        aria-hidden="true"
        style={{ scaleX }}
        className="fixed top-0 right-0 left-0 z-[70] h-[2px] origin-left bg-gradient-to-r from-[#B6FF00] via-[#e2ff8a] to-[#00E5FF]"
      />

      {/* Desktop section telemetry rail */}
      <nav
        aria-label="Section indicators"
        className="fixed top-1/2 right-4 z-40 hidden -translate-y-1/2 flex-col items-end gap-2.5 xl:flex"
      >
        {trackedSections.map(({ id, code }) => {
          const isActive = active === id
          return (
            <a
              key={id}
              href={`#${id}`}
              aria-label={`Jump to ${id}`}
              className="group flex items-center gap-2 py-0.5"
            >
              <span
                className={`font-mono text-[9px] tracking-[0.2em] transition ${
                  isActive
                    ? 'text-[#B6FF00] opacity-100'
                    : 'text-[#606878] opacity-0 group-hover:text-white group-hover:opacity-100'
                }`}
              >
                {code}
              </span>
              <span
                className={`block h-[2px] rounded-full transition-all duration-300 ${
                  isActive
                    ? 'w-6 bg-[#B6FF00] shadow-[0_0_10px_rgba(182,255,0,0.8)]'
                    : 'w-2 bg-white/20 group-hover:w-4 group-hover:bg-[#00E5FF]'
                }`}
              />
            </a>
          )
        })}
      </nav>
    </>
  )
}
