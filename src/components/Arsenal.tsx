import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import {
  Code,
  Database,
  Layout,
  Server,
  ShieldAlert,
  Wrench,
} from 'lucide-react'
import { type SkillCategory, skillCategories } from '../data/portfolioData'
import { SectionHeader } from './SectionHeader'

const categoryIcons: Record<string, typeof Code> = {
  programming: Code,
  frontend: Layout,
  backend: Server,
  databases: Database,
  cybersecurity: ShieldAlert,
  tools: Wrench,
}

function SpotlightCategoryCard({ category, index }: { category: SkillCategory; index: number }) {
  const [spot, setSpot] = useState({ x: 50, y: 50, active: false })
  const Icon = categoryIcons[category.id] || Code
  const isLime = category.accent === 'lime'
  const isWide = category.id === 'cybersecurity' || category.id === 'tools'

  const handleMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect()
    setSpot({
      x: ((e.clientX - rect.left) / rect.width) * 100,
      y: ((e.clientY - rect.top) / rect.height) * 100,
      active: true,
    })
  }

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{ duration: 0.42, delay: index * 0.04 }}
      onMouseMove={handleMove}
      onMouseLeave={() => setSpot((s) => ({ ...s, active: false }))}
      className={`group relative overflow-hidden rounded-3xl border border-white/[0.09] bg-[#0A0B0F] p-6 transition-colors hover:border-white/20 sm:p-7 ${
        isWide ? 'lg:col-span-2' : 'lg:col-span-1'
      }`}
    >
      {/* Dynamic mouse-tracking radial spotlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-300"
        style={{
          opacity: spot.active ? 1 : 0,
          background: `radial-gradient(380px circle at ${spot.x}% ${spot.y}%, ${
            isLime ? 'rgba(182,255,0,0.11)' : 'rgba(0,229,255,0.11)'
          }, transparent 65%)`,
        }}
      />

      <div className="relative flex items-start justify-between gap-4">
        <div className="flex items-center gap-3.5">
          <span
            className={`inline-flex h-11 w-11 items-center justify-center rounded-2xl border ${
              isLime
                ? 'border-[#B6FF00]/30 bg-[#B6FF00]/10 text-[#B6FF00]'
                : 'border-[#00E5FF]/30 bg-[#00E5FF]/10 text-[#00E5FF]'
            }`}
          >
            <Icon className="h-5 w-5" />
          </span>
          <div>
            <p className="font-mono text-[10px] tracking-[0.22em] text-[#606878]">
              {category.code}
            </p>
            <h3 className="font-display text-xl font-bold text-white sm:text-2xl">
              {category.title}
            </h3>
          </div>
        </div>
        <span className="rounded-full border border-white/10 bg-white/[0.03] px-2.5 py-1 font-mono text-[10px] text-[#98A0B0]">
          {category.items.length} items
        </span>
      </div>

      <p className="relative mt-4 max-w-xl text-sm leading-relaxed text-[#98A0B0]">
        {category.summary}
      </p>

      <div
        className={`relative mt-6 grid gap-2.5 ${
          isWide ? 'grid-cols-1 sm:grid-cols-2' : 'grid-cols-1'
        }`}
      >
        {category.items.map((item) => (
          <div
            key={`${category.id}-${item.name}`}
            className="flex flex-col justify-between rounded-xl border border-white/[0.06] bg-[#06070A]/80 px-4 py-3 transition duration-200 hover:border-white/20 hover:bg-[#10131A]"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="flex items-center gap-2 font-mono text-xs font-semibold text-white sm:text-[13px]">
                <span
                  className={`h-1.5 w-1.5 rounded-full ${
                    isLime ? 'bg-[#B6FF00]' : 'bg-[#00E5FF]'
                  }`}
                />
                {item.name}
              </span>
              {item.tag && (
                <span className="rounded-full border border-[#00E5FF]/30 bg-[#00E5FF]/10 px-2 py-0.5 font-mono text-[9px] tracking-[0.12em] text-[#00E5FF] uppercase">
                  {item.tag}
                </span>
              )}
            </div>
            <p className="mt-1 pl-3.5 text-xs text-[#7F889A]">{item.note}</p>
          </div>
        ))}
      </div>
    </motion.article>
  )
}

export function Arsenal() {
  const [activeFilter, setActiveFilter] = useState<string>('all')

  const tabs = [
    { id: 'all', label: 'All Ecosystems' },
    ...skillCategories.map((c) => ({ id: c.id, label: c.title })),
  ]

  const visibleCategories =
    activeFilter === 'all'
      ? skillCategories
      : skillCategories.filter((c) => c.id === activeFilter)

  return (
    <section
      id="arsenal"
      className="relative overflow-hidden border-t border-white/[0.06] bg-[#060709] py-24 sm:py-32"
    >
      <div className="bg-cyber-grid mask-radial-fade pointer-events-none absolute inset-0 opacity-35" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeader
            index="02"
            eyebrow="Technical Arsenal"
            title="Tools, stacks & security"
            highlight="ecosystems."
            accent="cyan"
            description="Every language, framework, database, and security environment I actively build and experiment with — presented honestly without arbitrary percentage bars."
          />
        </div>

        {/* Animated filter tabs */}
        <div
          role="tablist"
          aria-label="Filter technical arsenal"
          className="mt-10 flex flex-wrap gap-2"
        >
          {tabs.map((tab) => {
            const active = activeFilter === tab.id
            return (
              <button
                key={tab.id}
                role="tab"
                type="button"
                aria-selected={active}
                onClick={() => setActiveFilter(tab.id)}
                className={`relative rounded-full px-4 py-2 font-mono text-[11px] tracking-[0.14em] uppercase transition ${
                  active ? 'text-[#050505]' : 'text-[#98A0B0] hover:text-white'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="arsenal-active-tab"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    className="absolute inset-0 rounded-full bg-[#B6FF00]"
                  />
                )}
                <span className="relative z-10">{tab.label}</span>
              </button>
            )
          })}
        </div>

        {/* Bento Ecosystem Grid */}
        <motion.div
          layout
          className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3"
        >
          <AnimatePresence mode="popLayout">
            {visibleCategories.map((cat, idx) => (
              <SpotlightCategoryCard key={cat.id} category={cat} index={idx} />
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  )
}
