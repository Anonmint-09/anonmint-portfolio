import { motion } from 'framer-motion'

interface SectionHeaderProps {
  index: string
  eyebrow: string
  title: string
  highlight?: string
  description?: string
  accent?: 'lime' | 'cyan'
  align?: 'left' | 'center'
}

export function SectionHeader({
  index,
  eyebrow,
  title,
  highlight,
  description,
  accent = 'lime',
  align = 'left',
}: SectionHeaderProps) {
  const accentColor = accent === 'lime' ? 'text-[#B6FF00]' : 'text-[#00E5FF]'
  const dotBg = accent === 'lime' ? 'bg-[#B6FF00]' : 'bg-[#00E5FF]'

  return (
    <motion.div
      initial={{ opacity: 0, y: 26 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.35 }}
      transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
      className={align === 'center' ? 'mx-auto max-w-3xl text-center' : 'max-w-3xl'}
    >
      <div
        className={`mb-4 inline-flex items-center gap-3 font-mono text-[11px] tracking-[0.26em] uppercase ${
          align === 'center' ? 'justify-center' : ''
        }`}
      >
        <span className={`inline-block h-1.5 w-1.5 rounded-full ${dotBg}`} />
        <span className={accentColor}>{index}</span>
        <span className="h-[1px] w-7 bg-white/15" />
        <span className="text-[#98A0B0]">{eyebrow}</span>
      </div>

      <h2 className="font-display text-3xl leading-[1.06] font-bold tracking-[-0.03em] text-white sm:text-5xl lg:text-[3.4rem]">
        {title}{' '}
        {highlight && (
          <span className={accent === 'lime' ? 'text-[#B6FF00]' : 'text-[#00E5FF]'}>
            {highlight}
          </span>
        )}
      </h2>

      {description && (
        <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#98A0B0] sm:text-lg">
          {description}
        </p>
      )}
    </motion.div>
  )
}
