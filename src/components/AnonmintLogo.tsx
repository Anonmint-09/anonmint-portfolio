interface AnonmintLogoProps {
  className?: string
  showWordmark?: boolean
}

export function AnonmintLogo({ className = 'h-9 w-9', showWordmark = false }: AnonmintLogoProps) {
  return (
    <span className="inline-flex items-center gap-3 select-none">
      <svg
        viewBox="0 0 64 64"
        fill="none"
        className={className}
        aria-hidden="true"
      >
        <path
          d="M32 6L54 17.5V34.5C54 46.2 44.6 54.4 32 58C19.4 54.4 10 46.2 10 34.5V17.5L32 6Z"
          fill="#07090C"
          stroke="#B6FF00"
          strokeWidth="2.2"
          strokeLinejoin="round"
        />
        <path
          d="M32 13L47 21V33.5C47 41.8 40.6 47.6 32 50.4C23.4 47.6 17 41.8 17 33.5V21L32 13Z"
          stroke="#00E5FF"
          strokeOpacity="0.38"
          strokeWidth="1.2"
          strokeLinejoin="round"
        />
        <path
          d="M23 41.5L32 20L41 41.5"
          stroke="#F8FAFC"
          strokeWidth="2.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M26.5 34.5H37.5"
          stroke="#00E5FF"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
        <circle cx="32" cy="17.5" r="2.2" fill="#B6FF00" />
      </svg>

      {showWordmark && (
        <span className="flex flex-col leading-none">
          <span className="font-display text-base font-bold tracking-[0.22em] text-white">
            ANON<span className="text-[#B6FF00]">MINT</span>
          </span>
          <span className="mt-0.5 font-mono text-[9px] tracking-[0.28em] text-[#98A0B0] uppercase">
            Karim Shaikh
          </span>
        </span>
      )}
    </span>
  )
}
