import { useState } from 'react'
import { motion } from 'framer-motion'
import { Code2, Cpu, Network, Shield, TerminalSquare, Wrench } from 'lucide-react'
import { aboutDomains, ethosPillars } from '../data/portfolioData'
import { siteConfig } from '../data/siteConfig'
import { AnonmintLogo } from './AnonmintLogo'
import { SectionHeader } from './SectionHeader'

const domainIcons = [Cpu, Code2, Wrench, TerminalSquare, Network, Shield]

export function About() {
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 })

  const handleTiltMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect()
    const px = (e.clientX - rect.left) / rect.width - 0.5
    const py = (e.clientY - rect.top) / rect.height - 0.5
    setTilt({ rx: -py * 10, ry: px * 10 })
  }

  const handleTiltReset = () => setTilt({ rx: 0, ry: 0 })

  return (
    <section
      id="about"
      className="relative overflow-hidden bg-[#050505] py-24 sm:py-32"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/3 left-[-12%] h-[420px] w-[420px] rounded-full bg-[#00E5FF]/[0.04] blur-[120px]"
      />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start lg:gap-14">
          {/* Left editorial narrative */}
          <div className="lg:col-span-7">
            <SectionHeader
              index="01"
              eyebrow="Identity / About"
              title="Engineering software with a"
              highlight="security-first mindset."
            />

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.35 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="mt-8 text-lg leading-relaxed text-[#E4E9F2] sm:text-xl"
            >
              I&apos;m <span className="font-semibold text-white">{siteConfig.creator}</span> — a
              Computer Engineering student passionate about cybersecurity, software engineering,
              automation, and building meaningful technology.
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.35 }}
              transition={{ duration: 0.6, delay: 0.18 }}
              className="mt-4 max-w-2xl text-base leading-relaxed text-[#98A0B0]"
            >
              Through <span className="font-mono text-[#B6FF00]">ANONMINT</span>, I bring together
              two sides of the same curiosity: crafting full-stack, AI, and automation applications
              from scratch, while digging into Linux, networking, reconnaissance, and ethical
              hacking fundamentals to understand how systems actually behave under pressure.
            </motion.p>

            {/* Interactive Ethos Rows */}
            <div className="mt-10 divide-y divide-white/[0.08] border-y border-white/[0.08]">
              {ethosPillars.map((pillar, idx) => (
                <motion.div
                  key={pillar.verb}
                  initial={{ opacity: 0, x: -18 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.4 }}
                  transition={{ duration: 0.48, delay: 0.06 * idx }}
                  className="group relative flex flex-col gap-1 py-4 transition-colors sm:flex-row sm:items-center sm:justify-between sm:gap-6"
                >
                  <div className="flex items-center gap-4">
                    <span className="font-mono text-[10px] tracking-[0.2em] text-[#606878]">
                      0{idx + 1}
                    </span>
                    <span
                      className="font-display text-xl font-bold tracking-[0.06em] text-white transition-transform duration-300 group-hover:translate-x-1.5 sm:text-2xl"
                      style={{ textShadow: 'none' }}
                    >
                      {pillar.verb}
                      <span style={{ color: pillar.accent }}>.</span>
                    </span>
                  </div>
                  <p className="max-w-md text-sm text-[#98A0B0] transition-colors group-hover:text-[#D5DCE6] sm:text-right">
                    {pillar.note}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Right holographic 3D-tilt identity dossier */}
          <div className="lg:col-span-5 lg:sticky lg:top-28">
            <motion.div
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              style={{ perspective: 1000 }}
            >
              <div
                onMouseMove={handleTiltMove}
                onMouseLeave={handleTiltReset}
                style={{
                  transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
                  transition: tilt.rx === 0 && tilt.ry === 0 ? 'transform 0.55s ease' : 'transform 0.1s linear',
                }}
                className="glass-panel-strong relative overflow-hidden rounded-3xl border border-white/12 p-7 shadow-[0_30px_80px_-24px_rgba(0,0,0,0.9)]"
              >
                <div className="bg-dot-matrix pointer-events-none absolute inset-0 opacity-30" />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-16 -right-16 h-48 w-48 rounded-full bg-[#B6FF00]/[0.12] blur-3xl"
                />

                <div className="relative flex items-start justify-between">
                  <AnonmintLogo className="h-14 w-14" />
                  <span className="rounded-full border border-[#B6FF00]/35 bg-[#B6FF00]/10 px-3 py-1 font-mono text-[10px] tracking-[0.2em] text-[#B6FF00] uppercase">
                    Verified Profile
                  </span>
                </div>

                <div className="relative mt-6">
                  <p className="font-mono text-[10px] tracking-[0.24em] text-[#00E5FF] uppercase">
                    Digital Identity Dossier
                  </p>
                  <h3 className="mt-1 font-display text-3xl font-bold tracking-tight text-white">
                    {siteConfig.creator}
                  </h3>
                  <p className="mt-1 font-mono text-xs text-[#98A0B0]">
                    Handle // <span className="text-[#B6FF00]">{siteConfig.brand}</span>
                  </p>
                </div>

                <dl className="relative mt-7 space-y-3 border-t border-white/[0.08] pt-5 font-mono text-xs">
                  <div className="flex items-center justify-between gap-4">
                    <dt className="text-[#606878] uppercase">Track</dt>
                    <dd className="text-right text-white">Computer Engineering</dd>
                  </div>
                  <div className="flex items-center justify-between gap-4">
                    <dt className="text-[#606878] uppercase">Primary Focus</dt>
                    <dd className="text-right text-[#B6FF00]">Security × Software Dev</dd>
                  </div>
                  <div className="flex items-center justify-between gap-4">
                    <dt className="text-[#606878] uppercase">Direction</dt>
                    <dd className="text-right text-[#00E5FF]">Red / Purple Team</dd>
                  </div>
                  <div className="flex items-center justify-between gap-4">
                    <dt className="text-[#606878] uppercase">Mindset</dt>
                    <dd className="text-right text-[#D5DCE6]">Continuous Learner</dd>
                  </div>
                </dl>

                <div className="relative mt-6 rounded-xl border border-white/[0.08] bg-[#050505]/70 px-4 py-3 font-mono text-[11px] text-[#98A0B0]">
                  <span className="text-[#B6FF00]">$</span> motto --print
                  <div className="mt-1 text-white">&quot;{siteConfig.tagline}&quot;</div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Interactive Focus Domains Grid */}
        <div className="mt-20 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {aboutDomains.map((domain, idx) => {
            const Icon = domainIcons[idx] || Shield
            const isCyan = idx % 2 === 1
            return (
              <motion.article
                key={domain.code}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.5, delay: idx * 0.05 }}
                className="group relative overflow-hidden rounded-2xl border border-white/[0.08] bg-[#0A0B0F] p-6 transition-all duration-300 hover:border-white/20 hover:bg-[#0E1016]"
              >
                <div className="mb-4 flex items-center justify-between">
                  <span
                    className={`inline-flex h-10 w-10 items-center justify-center rounded-xl border ${
                      isCyan
                        ? 'border-[#00E5FF]/25 bg-[#00E5FF]/10 text-[#00E5FF]'
                        : 'border-[#B6FF00]/25 bg-[#B6FF00]/10 text-[#B6FF00]'
                    }`}
                  >
                    <Icon className="h-4.5 w-4.5" />
                  </span>
                  <span className="font-mono text-[10px] tracking-[0.22em] text-[#606878]">
                    {domain.code}
                  </span>
                </div>
                <h3 className="font-display text-lg font-semibold text-white transition group-hover:text-[#B6FF00]">
                  {domain.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#98A0B0]">{domain.description}</p>
              </motion.article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
