import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { CornerDownLeft, RotateCcw, ShieldCheck, Terminal } from 'lucide-react'
import { securityLabDomains } from '../data/portfolioData'
import {
  allCommandNames,
  executeSimulatedCommand,
  initialTerminalEntries,
  quickCommands,
  type TerminalEntry,
} from '../data/terminalCommands'
import { SectionHeader } from './SectionHeader'

export function SecurityLab() {
  const [entries, setEntries] = useState<TerminalEntry[]>(initialTerminalEntries)
  const [input, setInput] = useState('')
  const [history, setHistory] = useState<string[]>(['whoami', 'cat interests.txt'])
  const [histIdx, setHistIdx] = useState<number>(-1)
  const [activeDomain, setActiveDomain] = useState(0)

  const scrollRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight
    }
  }, [entries])

  const runCommand = (rawCmd: string) => {
    const trimmed = rawCmd.trim()
    if (!trimmed) return

    const res = executeSimulatedCommand(trimmed)
    if (res.clear) {
      setEntries([
        {
          id: `clear-${Date.now()}`,
          type: 'system',
          lines: ['Terminal cleared. Type "help" for available safe commands.'],
          accent: 'muted',
        },
      ])
    } else {
      setEntries((prev) => [
        ...prev,
        {
          id: `in-${Date.now()}-${Math.random()}`,
          type: 'input',
          command: trimmed,
          lines: [],
        },
        {
          id: `out-${Date.now()}-${Math.random()}`,
          type: res.type || 'output',
          lines: res.lines || [],
          accent: res.accent,
        },
      ])
    }

    setHistory((prev) => [trimmed, ...prev.slice(0, 29)])
    setHistIdx(-1)
    setInput('')
  }

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      runCommand(input)
    } else if (e.key === 'ArrowUp') {
      e.preventDefault()
      if (history.length === 0) return
      const next = Math.min(histIdx + 1, history.length - 1)
      setHistIdx(next)
      setInput(history[next])
    } else if (e.key === 'ArrowDown') {
      e.preventDefault()
      if (histIdx <= 0) {
        setHistIdx(-1)
        setInput('')
      } else {
        const next = histIdx - 1
        setHistIdx(next)
        setInput(history[next])
      }
    } else if (e.key === 'Tab') {
      e.preventDefault()
      const lower = input.toLowerCase()
      const match = allCommandNames.find((c) => c.startsWith(lower))
      if (match) setInput(match)
    }
  }

  const resetTerminal = () => {
    setEntries(initialTerminalEntries)
    setInput('')
    setHistIdx(-1)
  }

  return (
    <section
      id="lab"
      className="relative overflow-hidden border-y border-[#00E5FF]/15 bg-[#04060A] py-24 sm:py-32"
    >
      {/* Distinct SOC-inspired fine cyan grid */}
      <div className="bg-cyber-grid-fine pointer-events-none absolute inset-0 opacity-60" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-1/4 h-[380px] w-[520px] rounded-full bg-[#00E5FF]/[0.06] blur-[140px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 bottom-0 h-[360px] w-[420px] rounded-full bg-[#B6FF00]/[0.045] blur-[130px]"
      />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeader
            index="04"
            eyebrow="Interactive Environment"
            title="THE SECURITY"
            highlight="LAB."
            accent="cyan"
            description="A sandboxed frontend simulation of my learning environment — reconnaissance concepts, Linux labs, networking experiments, web security, and TryHackMe practice."
          />

          <div className="inline-flex items-center gap-2.5 self-start rounded-full border border-[#00E5FF]/30 bg-[#00E5FF]/[0.08] px-4 py-2 font-mono text-[10px] tracking-[0.2em] text-[#00E5FF] uppercase">
            <ShieldCheck className="h-3.5 w-3.5" />
            <span>Safe Frontend Simulation · Not a Real Shell</span>
          </div>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left lab modules selector */}
          <div className="space-y-2.5 lg:col-span-5">
            {securityLabDomains.map((domain, idx) => {
              const isActive = activeDomain === idx
              return (
                <motion.button
                  key={domain.code}
                  type="button"
                  onClick={() => setActiveDomain(idx)}
                  initial={{ opacity: 0, x: -16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.4, delay: idx * 0.04 }}
                  className={`w-full rounded-2xl border p-4 text-left transition-all duration-300 ${
                    isActive
                      ? 'border-[#00E5FF]/55 bg-[#0A131C]/90 shadow-[0_0_32px_-14px_rgba(0,229,255,0.45)]'
                      : 'border-white/[0.07] bg-[#07090F]/75 hover:border-white/20 hover:bg-[#0B0E16]'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[10px] tracking-[0.2em] text-[#00E5FF]">
                      {domain.code}
                    </span>
                    <span
                      className={`h-1.5 w-1.5 rounded-full transition ${
                        isActive ? 'bg-[#B6FF00] shadow-[0_0_8px_#B6FF00]' : 'bg-white/20'
                      }`}
                    />
                  </div>
                  <h3 className="mt-1 font-display text-base font-semibold text-white">
                    {domain.title}
                  </h3>
                  {isActive && (
                    <motion.p
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      className="mt-1.5 text-xs leading-relaxed text-[#A3B0C2]"
                    >
                      {domain.detail}
                    </motion.p>
                  )}
                </motion.button>
              )
            })}
          </div>

          {/* Right interactive simulated terminal */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.65 }}
            className="flex flex-col lg:col-span-7"
          >
            <div
              onClick={() => inputRef.current?.focus()}
              data-cursor-label="RUN"
              className="flex h-full min-h-[460px] flex-col overflow-hidden rounded-3xl border border-[#00E5FF]/30 bg-[#05070B]/95 shadow-[0_28px_80px_-24px_rgba(0,229,255,0.22)]"
            >
              {/* Window chrome */}
              <div className="flex items-center justify-between border-b border-white/[0.08] bg-[#090D14] px-5 py-3.5">
                <div className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#00E5FF]/60" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#B6FF00]/75" />
                  <span className="ml-3 flex items-center gap-1.5 font-mono text-[11px] text-[#98A0B0]">
                    <Terminal className="h-3.5 w-3.5 text-[#B6FF00]" />
                    anonmint@security-lab:~
                  </span>
                </div>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation()
                    resetTerminal()
                  }}
                  title="Reset terminal"
                  className="inline-flex items-center gap-1.5 rounded-md border border-white/10 px-2.5 py-1 font-mono text-[10px] text-[#98A0B0] transition hover:border-[#00E5FF]/50 hover:text-white"
                >
                  <RotateCcw className="h-3 w-3" />
                  Reset
                </button>
              </div>

              {/* Scrollable output stream */}
              <div
                ref={scrollRef}
                className="flex-1 space-y-3 overflow-y-auto p-5 font-mono text-xs leading-relaxed sm:text-[13px]"
                style={{ maxHeight: '360px' }}
              >
                {entries.map((entry) => (
                  <div key={entry.id} className="space-y-0.5">
                    {entry.type === 'input' ? (
                      <p className="flex flex-wrap items-center gap-x-2">
                        <span className="text-[#B6FF00]">anonmint@security-lab:~$</span>
                        <span className="text-white">{entry.command}</span>
                      </p>
                    ) : entry.type === 'error' ? (
                      entry.lines.map((line, i) => (
                        <p key={i} className="text-[#FF6B6B]">
                          {line}
                        </p>
                      ))
                    ) : (
                      entry.lines.map((line, i) => (
                        <p
                          key={i}
                          className={`whitespace-pre-wrap ${
                            entry.accent === 'lime'
                              ? 'text-[#B6FF00]'
                              : entry.accent === 'cyan'
                                ? 'text-[#00E5FF]'
                                : 'text-[#8F9BAE]'
                          }`}
                        >
                          {line}
                        </p>
                      ))
                    )}
                  </div>
                ))}
              </div>

              {/* Interactive prompt input */}
              <div className="border-t border-white/[0.08] bg-[#070A10] px-5 py-3.5">
                <div className="flex items-center gap-2 font-mono text-xs sm:text-[13px]">
                  <span className="shrink-0 text-[#B6FF00]">anonmint@security-lab:~$</span>
                  <input
                    ref={inputRef}
                    type="text"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyDown={handleKeyDown}
                    placeholder="type help and press Enter..."
                    spellCheck={false}
                    autoComplete="off"
                    aria-label="Simulated terminal command input"
                    className="w-full bg-transparent text-white placeholder-[#4A5365] focus:outline-none"
                  />
                  <button
                    type="button"
                    onClick={() => runCommand(input)}
                    aria-label="Execute simulated command"
                    className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-md border border-[#B6FF00]/30 bg-[#B6FF00]/10 text-[#B6FF00] transition hover:bg-[#B6FF00] hover:text-[#050505]"
                  >
                    <CornerDownLeft className="h-3.5 w-3.5" />
                  </button>
                </div>

                {/* Quick command chips */}
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {quickCommands.map((cmd) => (
                    <button
                      key={cmd}
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation()
                        runCommand(cmd)
                      }}
                      className="rounded-md border border-white/[0.09] bg-white/[0.03] px-2.5 py-1 font-mono text-[10px] text-[#A2AEC0] transition hover:border-[#00E5FF]/50 hover:text-[#00E5FF]"
                    >
                      {cmd}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
