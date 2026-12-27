import { useRef } from 'react'
import { motion, useScroll, useSpring } from 'framer-motion'
import { journeyTimeline } from '../data/portfolioData'
import { SectionHeader } from './SectionHeader'

export function Journey() {
  const containerRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 72%', 'end 65%'],
  })
  const scaleY = useSpring(scrollYProgress, { stiffness: 120, damping: 24, restDelta: 0.001 })

  return (
    <section
      id="journey"
      className="relative overflow-hidden border-t border-white/[0.06] bg-[#06070A] py-24 sm:py-32"
    >
      <div className="bg-cyber-grid mask-radial-fade pointer-events-none absolute inset-0 opacity-30" />

      <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeader
          index="06"
          eyebrow="Experience & Progression"
          title="The ANONMINT"
          highlight="evolution."
          align="center"
          description="From engineering fundamentals to full-stack architecture and cybersecurity exploration — stepping steadily toward Red/Purple Team engineering."
        />

        <div ref={containerRef} className="relative mt-16 pb-4">
          {/* Background track spine */}
          <div
            aria-hidden="true"
            className="absolute top-0 bottom-0 left-5 w-[2px] bg-white/10 md:left-1/2 md:-translate-x-1/2"
          />

          {/* Scroll-linked animated laser spine */}
          <motion.div
            aria-hidden="true"
            style={{ scaleY }}
            className="absolute top-0 bottom-0 left-5 w-[2px] origin-top bg-gradient-to-b from-[#B6FF00] via-[#00E5FF] to-[#B6FF00] shadow-[0_0_16px_rgba(182,255,0,0.55)] md:left-1/2 md:-translate-x-1/2"
          />

          <div className="space-y-10 md:space-y-14">
            {journeyTimeline.map((item, idx) => {
              const isLeft = idx % 2 === 0
              const isLime = item.accent === 'lime'

              return (
                <div
                  key={item.step}
                  className="relative grid grid-cols-1 md:grid-cols-2 md:gap-12"
                >
                  {/* Node marker */}
                  <div
                    aria-hidden="true"
                    className={`absolute top-6 left-5 z-10 flex h-4 w-4 -translate-x-1/2 items-center justify-center rounded-full border-2 bg-[#050505] md:left-1/2 ${
                      isLime
                        ? 'border-[#B6FF00] shadow-[0_0_16px_rgba(182,255,0,0.8)]'
                        : 'border-[#00E5FF] shadow-[0_0_16px_rgba(0,229,255,0.8)]'
                    }`}
                  >
                    <span
                      className={`h-1.5 w-1.5 rounded-full ${
                        isLime ? 'bg-[#B6FF00]' : 'bg-[#00E5FF]'
                      }`}
                    />
                  </div>

                  {/* Card placed left or right on desktop */}
                  <motion.div
                    initial={{ opacity: 0, x: isLeft ? -28 : 28, y: 12 }}
                    whileInView={{ opacity: 1, x: 0, y: 0 }}
                    viewport={{ once: true, amount: 0.35 }}
                    transition={{ duration: 0.58, ease: [0.16, 1, 0.3, 1] }}
                    className={`pl-12 md:pl-0 ${
                      isLeft
                        ? 'md:col-start-1 md:pr-4 md:text-right'
                        : 'md:col-start-2 md:pl-4 md:text-left'
                    }`}
                  >
                    <div className="group rounded-2xl border border-white/[0.08] bg-[#0B0D13] p-6 transition hover:border-white/22 hover:bg-[#0F121A]">
                      <div
                        className={`flex items-center gap-3 font-mono text-[10px] tracking-[0.22em] uppercase ${
                          isLeft ? 'md:justify-end' : ''
                        }`}
                      >
                        <span className={isLime ? 'text-[#B6FF00]' : 'text-[#00E5FF]'}>
                          STEP {item.step}
                        </span>
                        <span className="h-[1px] w-5 bg-white/15" />
                        <span className="text-[#6F7889]">{item.phase}</span>
                      </div>

                      <h3 className="mt-2 font-display text-xl font-bold text-white transition group-hover:text-[#B6FF00] sm:text-2xl">
                        {item.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-[#98A0B0]">
                        {item.description}
                      </p>
                    </div>
                  </motion.div>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
