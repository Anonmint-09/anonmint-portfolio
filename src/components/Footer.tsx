import { ArrowUp } from 'lucide-react'
import { siteConfig } from '../data/siteConfig'
import { AnonmintLogo } from './AnonmintLogo'
import { MagneticButton } from './MagneticButton'

const CURRENT_YEAR = new Date().getFullYear()

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <footer className="border-t border-white/[0.08] bg-[#050505] py-10">
      <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-8 px-5 sm:flex-row sm:items-center sm:px-8">
        <div>
          <AnonmintLogo className="h-8 w-8" showWordmark />
          <p className="mt-3 font-mono text-[10px] tracking-[0.2em] text-[#6F7889] uppercase">
            {siteConfig.tagline}
          </p>
        </div>

        <nav aria-label="Footer navigation" className="flex flex-wrap gap-5 font-mono text-[11px] tracking-[0.14em] text-[#98A0B0] uppercase">
          <a href="#about" className="transition hover:text-[#B6FF00]">About</a>
          <a href="#arsenal" className="transition hover:text-[#B6FF00]">Arsenal</a>
          <a href="#projects" className="transition hover:text-[#B6FF00]">Projects</a>
          <a href="#lab" className="transition hover:text-[#00E5FF]">Lab</a>
          <a href="#contact" className="transition hover:text-[#B6FF00]">Contact</a>
        </nav>

        <MagneticButton
          onClick={scrollToTop}
          ariaLabel="Back to top"
          cursorLabel="TOP"
          className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-white/[0.03] text-white transition hover:border-[#B6FF00] hover:text-[#B6FF00]"
        >
          <ArrowUp className="h-4 w-4" />
        </MagneticButton>
      </div>

      <div className="mx-auto mt-8 flex max-w-7xl flex-col justify-between gap-2 border-t border-white/[0.06] px-5 pt-6 font-mono text-[10px] tracking-[0.16em] text-[#606878] uppercase sm:flex-row sm:px-8">
        <span>© {CURRENT_YEAR} {siteConfig.brand} · {siteConfig.creator}</span>
        <span>Built with React · TypeScript · Tailwind · Three.js · Motion</span>
      </div>
    </footer>
  )
}
