import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, CheckCircle2, Layers, Lock, X } from 'lucide-react'
import { GithubIcon } from './BrandIcons'
import type { ProjectItem } from '../data/portfolioData'
import { ProjectVisual } from './ProjectVisual'

interface ProjectModalProps {
  project: ProjectItem | null
  onClose: () => void
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  const [notice, setNotice] = useState('')
  const [prevProjectId, setPrevProjectId] = useState<string | null>(null)
  const currentId = project?.id ?? null
  if (currentId !== prevProjectId) {
    setPrevProjectId(currentId)
    setNotice('')
  }

  useEffect(() => {
    if (!project) return
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = prev
      window.removeEventListener('keydown', onKey)
    }
  }, [project, onClose])

  const handleLinkClick = (url: string, label: string) => {
    if (url.trim()) {
      window.open(url, '_blank', 'noopener,noreferrer')
    } else {
      setNotice(`${label} URL is intentionally unconfigured. Add the real link in src/data/portfolioData.ts.`)
    }
  }

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          onClick={onClose}
          className="fixed inset-0 z-[120] flex items-center justify-center bg-black/80 p-3 backdrop-blur-lg sm:p-6"
        >
          <motion.div
            initial={{ opacity: 0, y: 36, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.96 }}
            transition={{ duration: 0.36, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-3xl border border-white/15 bg-[#080A0F] shadow-[0_32px_90px_-16px_rgba(0,0,0,0.95)]"
          >
            {/* Visual header */}
            <div className="relative h-48 w-full overflow-hidden border-b border-white/[0.08] sm:h-56">
              <ProjectVisual type={project.visualType} accent={project.accent} />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#080A0F] via-transparent to-transparent" />

              <button
                type="button"
                onClick={onClose}
                aria-label="Close project details"
                className="absolute top-4 right-4 inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-[#050505]/80 text-white backdrop-blur transition hover:border-[#B6FF00] hover:text-[#B6FF00]"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="absolute bottom-4 left-6 flex flex-wrap items-center gap-2.5">
                <span className="rounded-full border border-white/15 bg-[#050505]/80 px-3 py-1 font-mono text-[10px] tracking-[0.2em] text-[#B6FF00]">
                  PROJECT {project.number}
                </span>
                <span className="rounded-full border border-[#00E5FF]/35 bg-[#00E5FF]/10 px-3 py-1 font-mono text-[10px] tracking-[0.16em] text-[#00E5FF] uppercase">
                  {project.status}
                </span>
              </div>
            </div>

            {/* Content body */}
            <div className="p-6 sm:p-8">
              <p className="font-mono text-[11px] tracking-[0.2em] text-[#98A0B0] uppercase">
                {project.categoryLabel}
              </p>
              <h3
                id="project-modal-title"
                className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl"
              >
                {project.title}
              </h3>
              <p className="mt-4 text-sm leading-relaxed text-[#C2CAD6] sm:text-base">
                {project.fullDescription}
              </p>

              {/* Evolution section (e.g. ReconMint) */}
              {project.evolution && (
                <div className="mt-7 rounded-2xl border border-[#B6FF00]/25 bg-[#B6FF00]/[0.04] p-5">
                  <h4 className="mb-4 flex items-center gap-2 font-mono text-[11px] tracking-[0.2em] text-[#B6FF00] uppercase">
                    <Layers className="h-3.5 w-3.5" />
                    Project Evolution
                  </h4>
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    {project.evolution.map((stage) => (
                      <div
                        key={stage.phase}
                        className="rounded-xl border border-white/[0.08] bg-[#06070A] p-4"
                      >
                        <p className="font-mono text-[10px] tracking-[0.16em] text-[#00E5FF] uppercase">
                          {stage.phase}
                        </p>
                        <p className="mt-1 font-display text-base font-semibold text-white">
                          {stage.title}
                        </p>
                        <p className="mt-1.5 text-xs leading-relaxed text-[#98A0B0]">
                          {stage.detail}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Features */}
              <div className="mt-7">
                <h4 className="font-mono text-[11px] tracking-[0.2em] text-[#98A0B0] uppercase">
                  Key Features &amp; Scope
                </h4>
                <ul className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                  {project.features.map((feat) => (
                    <li
                      key={feat}
                      className="flex items-start gap-2.5 rounded-xl border border-white/[0.06] bg-[#0C0E14] px-3.5 py-2.5 text-xs text-[#D3DAE5] sm:text-[13px]"
                    >
                      <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#B6FF00]" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {project.architectureNote && (
                <div className="mt-6 rounded-xl border border-white/[0.08] bg-[#050609] p-4 font-mono text-xs leading-relaxed text-[#98A0B0]">
                  <span className="text-[#00E5FF]">ARCHITECTURE // </span>
                  {project.architectureNote}
                </div>
              )}

              {/* Tech Stack */}
              <div className="mt-6 flex flex-wrap gap-2">
                {project.techStack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full border border-white/12 bg-white/[0.04] px-3 py-1 font-mono text-[11px] text-[#E3E8F0]"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              {/* Action buttons (honest placeholders) */}
              <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-white/[0.08] pt-6">
                <button
                  type="button"
                  onClick={() => handleLinkClick(project.githubUrl, 'GitHub Repository')}
                  className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.05] px-5 py-2.5 font-mono text-xs font-semibold tracking-[0.14em] text-white uppercase transition hover:border-[#B6FF00] hover:text-[#B6FF00]"
                >
                  <GithubIcon className="h-4 w-4" />
                  <span>{project.githubUrl ? 'View GitHub' : 'GitHub (Placeholder)'}</span>
                </button>

                <button
                  type="button"
                  onClick={() => handleLinkClick(project.liveDemoUrl, 'Live Demo')}
                  className="inline-flex items-center gap-2 rounded-full border border-[#00E5FF]/35 bg-[#00E5FF]/10 px-5 py-2.5 font-mono text-xs font-semibold tracking-[0.14em] text-[#00E5FF] uppercase transition hover:bg-[#00E5FF] hover:text-[#050505]"
                >
                  {project.liveDemoUrl ? (
                    <ArrowUpRight className="h-4 w-4" />
                  ) : (
                    <Lock className="h-3.5 w-3.5" />
                  )}
                  <span>{project.liveDemoUrl ? 'Live Demo' : 'Demo (Coming Soon)'}</span>
                </button>
              </div>

              {notice && (
                <p className="mt-3 rounded-lg border border-[#B6FF00]/25 bg-[#B6FF00]/[0.06] px-3.5 py-2 font-mono text-[11px] text-[#D8FF70]">
                  {notice}
                </p>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
