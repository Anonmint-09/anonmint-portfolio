import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, Layers } from 'lucide-react'
import { GithubIcon } from './BrandIcons'
import {
  type ProjectCategory,
  type ProjectItem,
  projects,
} from '../data/portfolioData'
import { ProjectModal } from './ProjectModal'
import { ProjectVisual } from './ProjectVisual'
import { SectionHeader } from './SectionHeader'

const filterCategories: ProjectCategory[] = [
  'All',
  'Cybersecurity',
  'Full-Stack',
  'AI & ML',
  'Android & Desktop',
]

export function Projects() {
  const [filter, setFilter] = useState<ProjectCategory>('All')
  const [selected, setSelected] = useState<ProjectItem | null>(null)

  const featuredProject = projects[0]
  const restProjects = projects.slice(1)

  const filteredProjects =
    filter === 'All'
      ? restProjects
      : projects.filter((p) => p.filterCategory === filter)

  const showSpotlight = filter === 'All'

  return (
    <section
      id="projects"
      className="relative overflow-hidden border-t border-white/[0.06] bg-[#050505] py-24 sm:py-32"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-40 right-[-10%] h-[500px] w-[500px] rounded-full bg-[#B6FF00]/[0.045] blur-[140px]"
      />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeader
            index="03"
            eyebrow="Featured Projects"
            title="Selected builds across"
            highlight="security & code."
            description="Every project below represents real concepts, prototypes, or active builds under ANONMINT. No fabricated repo URLs, fake live metrics, or placeholder achievements."
          />

          {/* Category filter pills */}
          <div className="flex flex-wrap gap-2">
            {filterCategories.map((cat) => {
              const active = filter === cat
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setFilter(cat)}
                  className={`relative rounded-full px-3.5 py-2 font-mono text-[10px] tracking-[0.16em] uppercase transition sm:text-[11px] ${
                    active ? 'text-[#050505]' : 'border border-white/10 text-[#98A0B0] hover:border-white/25 hover:text-white'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="projects-filter-pill"
                      transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                      className="absolute inset-0 rounded-full bg-[#B6FF00]"
                    />
                  )}
                  <span className="relative z-10">{cat}</span>
                </button>
              )
            })}
          </div>
        </div>

        {/* Flagship Spotlight: PROJECT 01 — ReconMint */}
        {showSpotlight && (
          <motion.article
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            onClick={() => setSelected(featuredProject)}
            data-cursor-label="OPEN"
            role="button"
            tabIndex={0}
            onKeyDown={(e) => e.key === 'Enter' && setSelected(featuredProject)}
            className="group relative mt-14 grid cursor-pointer grid-cols-1 overflow-hidden rounded-3xl border border-[#B6FF00]/25 bg-gradient-to-br from-[#0B0E11] via-[#07080B] to-[#080B0F] transition-all duration-500 hover:border-[#B6FF00]/60 lg:grid-cols-12"
          >
            <div className="relative min-h-[240px] overflow-hidden border-b border-white/[0.08] lg:col-span-6 lg:min-h-[380px] lg:border-r lg:border-b-0">
              <div className="h-full w-full transition-transform duration-700 group-hover:scale-[1.03]">
                <ProjectVisual type="recon" accent="lime" />
              </div>
              <div className="absolute top-5 left-5 flex items-center gap-2">
                <span className="rounded-full bg-[#B6FF00] px-3 py-1 font-mono text-[10px] font-bold tracking-[0.18em] text-[#050505] uppercase">
                  Flagship // {featuredProject.number}
                </span>
                <span className="rounded-full border border-white/15 bg-[#050505]/80 px-3 py-1 font-mono text-[10px] tracking-[0.14em] text-[#00E5FF] uppercase backdrop-blur">
                  {featuredProject.status}
                </span>
              </div>
            </div>

            <div className="flex flex-col justify-between p-7 sm:p-9 lg:col-span-6">
              <div>
                <p className="font-mono text-[11px] tracking-[0.22em] text-[#00E5FF] uppercase">
                  {featuredProject.categoryLabel}
                </p>
                <h3 className="mt-2 font-display text-3xl font-bold tracking-tight text-white transition group-hover:text-[#B6FF00] sm:text-4xl">
                  {featuredProject.title}
                </h3>
                <p className="mt-4 text-sm leading-relaxed text-[#A8B1C0] sm:text-base">
                  {featuredProject.fullDescription}
                </p>

                {/* Evolution strip */}
                <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {featuredProject.evolution?.map((ev) => (
                    <div
                      key={ev.phase}
                      className="rounded-xl border border-white/[0.08] bg-black/40 p-3.5"
                    >
                      <p className="flex items-center gap-1.5 font-mono text-[9px] tracking-[0.16em] text-[#B6FF00] uppercase">
                        <Layers className="h-3 w-3" />
                        {ev.phase}
                      </p>
                      <p className="mt-1 font-display text-sm font-semibold text-white">
                        {ev.title}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="mt-5 flex flex-wrap gap-1.5">
                  {featuredProject.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 font-mono text-[10px] text-[#CFD6E2]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-8 flex items-center justify-between border-t border-white/[0.08] pt-5">
                <span className="inline-flex items-center gap-2 font-mono text-xs text-[#98A0B0]">
                  <GithubIcon className="h-3.5 w-3.5" />
                  Repo Placeholder
                </span>
                <span className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold tracking-[0.14em] text-[#B6FF00] uppercase">
                  Inspect Architecture
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </span>
              </div>
            </div>
          </motion.article>
        )}

        {/* Asymmetric Project Grid (Projects 02–08 or filtered set) */}
        <motion.div
          layout
          className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, idx) => {
              const isWide = showSpotlight && idx === 0
              return (
                <motion.article
                  key={project.id}
                  layout
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.42, delay: idx * 0.04 }}
                  onClick={() => setSelected(project)}
                  data-cursor-label="OPEN"
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => e.key === 'Enter' && setSelected(project)}
                  className={`group flex cursor-pointer flex-col overflow-hidden rounded-3xl border border-white/[0.09] bg-[#0A0B10] transition-all duration-300 hover:border-white/25 hover:bg-[#0E1017] ${
                    isWide ? 'lg:col-span-2' : ''
                  }`}
                >
                  <div className="relative h-44 w-full overflow-hidden border-b border-white/[0.07]">
                    <div className="h-full w-full transition-transform duration-500 group-hover:scale-105">
                      <ProjectVisual type={project.visualType} accent={project.accent} />
                    </div>
                    <div className="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between">
                      <span className="rounded-full border border-white/15 bg-[#050505]/85 px-2.5 py-1 font-mono text-[10px] tracking-[0.18em] text-white backdrop-blur">
                        {project.number}
                      </span>
                      <span
                        className={`rounded-full border px-2.5 py-1 font-mono text-[9px] tracking-[0.14em] uppercase backdrop-blur ${
                          project.accent === 'lime'
                            ? 'border-[#B6FF00]/35 bg-[#050505]/80 text-[#B6FF00]'
                            : 'border-[#00E5FF]/35 bg-[#050505]/80 text-[#00E5FF]'
                        }`}
                      >
                        {project.status}
                      </span>
                    </div>
                  </div>

                  <div className="flex flex-1 flex-col justify-between p-6">
                    <div>
                      <p className="font-mono text-[10px] tracking-[0.18em] text-[#6F7889] uppercase">
                        {project.categoryLabel}
                      </p>
                      <h3 className="mt-1.5 font-display text-xl font-bold text-white transition group-hover:text-[#B6FF00] sm:text-2xl">
                        {project.title}
                      </h3>
                      <p className="mt-2.5 text-sm leading-relaxed text-[#98A0B0]">
                        {project.shortDescription}
                      </p>
                    </div>

                    <div className="mt-6">
                      <div className="flex flex-wrap gap-1.5">
                        {project.techStack.slice(0, isWide ? 6 : 4).map((tech) => (
                          <span
                            key={tech}
                            className="rounded-full border border-white/[0.08] bg-white/[0.03] px-2.5 py-0.5 font-mono text-[10px] text-[#CBD3DF]"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>

                      <div className="mt-5 flex items-center justify-between border-t border-white/[0.07] pt-4">
                        <span className="font-mono text-[10px] tracking-[0.14em] text-[#606878] uppercase">
                          Links: Placeholder
                        </span>
                        <span className="inline-flex items-center gap-1 font-mono text-[11px] font-semibold text-white transition group-hover:text-[#B6FF00]">
                          Details
                          <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                        </span>
                      </div>
                    </div>
                  </div>
                </motion.article>
              )
            })}
          </AnimatePresence>
        </motion.div>
      </div>

      <ProjectModal project={selected} onClose={() => setSelected(null)} />
    </section>
  )
}
