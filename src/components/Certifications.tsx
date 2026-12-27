import { motion } from 'framer-motion'
import { Award, CheckCircle2, Compass, Target } from 'lucide-react'
import { completedCertifications, learningRoadmap } from '../data/portfolioData'
import { SectionHeader } from './SectionHeader'

export function Certifications() {
  return (
    <section
      id="certifications"
      className="relative overflow-hidden bg-[#050505] py-24 sm:py-32"
    >
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeader
          index="05"
          eyebrow="Credentials & Trajectory"
          title="Completed certifications &"
          highlight="planned roadmap."
          description="Keeping verified completed credentials completely separate from upcoming certification goals and specialization tracks."
        />

        {/* Track 1: Completed Certifications */}
        <div className="mt-14">
          <div className="mb-6 flex items-center gap-3">
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#B6FF00]/35 bg-[#B6FF00]/10 text-[#B6FF00]">
              <Award className="h-4 w-4" />
            </span>
            <div>
              <h3 className="font-display text-xl font-bold text-white">Completed Credentials</h3>
              <p className="font-mono text-[10px] tracking-[0.2em] text-[#B6FF00] uppercase">
                Status: Completed
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {completedCertifications.map((cert, idx) => {
              const isLime = cert.accent === 'lime'
              return (
                <motion.article
                  key={`${cert.issuer}-${cert.title}`}
                  initial={{ opacity: 0, y: 22 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.35 }}
                  transition={{ duration: 0.5, delay: idx * 0.05 }}
                  className="group relative overflow-hidden rounded-2xl border border-white/[0.1] bg-gradient-to-br from-[#0F1218] to-[#08090D] p-6 transition-all duration-300 hover:border-white/25"
                >
                  {/* Subtle top metallic accent edge */}
                  <span
                    className={`absolute top-0 right-0 left-0 h-[2px] opacity-60 transition-opacity group-hover:opacity-100 ${
                      isLime
                        ? 'bg-gradient-to-r from-transparent via-[#B6FF00] to-transparent'
                        : 'bg-gradient-to-r from-transparent via-[#00E5FF] to-transparent'
                    }`}
                  />

                  <div className="flex items-start justify-between gap-3">
                    <span className="font-mono text-[11px] font-semibold tracking-[0.18em] text-[#98A0B0] uppercase">
                      {cert.issuer}
                    </span>
                    <span
                      className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 font-mono text-[9px] tracking-[0.14em] uppercase ${
                        isLime
                          ? 'border-[#B6FF00]/35 bg-[#B6FF00]/10 text-[#B6FF00]'
                          : 'border-[#00E5FF]/35 bg-[#00E5FF]/10 text-[#00E5FF]'
                      }`}
                    >
                      <CheckCircle2 className="h-3 w-3" />
                      Completed
                    </span>
                  </div>

                  <h4 className="mt-5 font-display text-xl font-bold leading-snug text-white transition group-hover:text-[#B6FF00]">
                    {cert.title}
                  </h4>

                  <p className="mt-3 font-mono text-[10px] tracking-[0.2em] text-[#606878] uppercase">
                    Domain // {cert.domain}
                  </p>
                </motion.article>
              )
            })}
          </div>
        </div>

        {/* Track 2: Planned Learning Roadmap */}
        <div className="mt-20">
          <div className="mb-6 flex items-center gap-3">
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-dashed border-[#00E5FF]/50 bg-[#00E5FF]/[0.07] text-[#00E5FF]">
              <Compass className="h-4 w-4" />
            </span>
            <div>
              <h3 className="font-display text-xl font-bold text-white">Planned Learning Roadmap</h3>
              <p className="font-mono text-[10px] tracking-[0.2em] text-[#00E5FF] uppercase">
                Status: Upcoming Goals (Not Yet Earned)
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {learningRoadmap.map((item, idx) => (
              <motion.article
                key={item.title}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.45, delay: idx * 0.04 }}
                className="flex flex-col justify-between rounded-2xl border border-dashed border-white/15 bg-[#07080B]/70 p-5 transition hover:border-[#00E5FF]/45 hover:bg-[#0A0E14]"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[10px] tracking-[0.18em] text-[#606878]">
                      TARGET {String(idx + 1).padStart(2, '0')}
                    </span>
                    <Target className="h-3.5 w-3.5 text-[#00E5FF]/70" />
                  </div>
                  <h4 className="mt-3 font-display text-lg font-semibold text-white">
                    {item.title}
                  </h4>
                  <p className="mt-2 text-xs leading-relaxed text-[#8E97A8]">{item.focus}</p>
                </div>

                <div className="mt-4 flex items-center justify-between border-t border-dashed border-white/10 pt-3 font-mono text-[9px] tracking-[0.16em] uppercase">
                  <span className="text-[#00E5FF]">{item.stage}</span>
                  <span className="text-[#606878]">Planned</span>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
