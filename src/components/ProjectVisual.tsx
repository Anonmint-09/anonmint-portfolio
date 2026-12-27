import type { ProjectItem } from '../data/portfolioData'

export function ProjectVisual({
  type,
  accent,
}: {
  type: ProjectItem['visualType']
  accent: 'lime' | 'cyan'
}) {
  const primary = accent === 'lime' ? '#B6FF00' : '#00E5FF'
  const secondary = accent === 'lime' ? '#00E5FF' : '#B6FF00'

  switch (type) {
    case 'recon':
      return (
        <svg viewBox="0 0 420 220" className="h-full w-full" aria-hidden="true">
          <defs>
            <radialGradient id="reconGlow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor={primary} stopOpacity="0.22" />
              <stop offset="100%" stopColor={primary} stopOpacity="0" />
            </radialGradient>
          </defs>
          <rect width="420" height="220" fill="#06080B" />
          <circle cx="210" cy="110" r="95" fill="url(#reconGlow)" />
          <circle cx="210" cy="110" r="88" stroke={primary} strokeOpacity="0.2" fill="none" strokeDasharray="4 6" />
          <circle cx="210" cy="110" r="60" stroke={secondary} strokeOpacity="0.25" fill="none" />
          <circle cx="210" cy="110" r="32" stroke={primary} strokeOpacity="0.38" fill="none" />
          <line x1="90" y1="110" x2="330" y2="110" stroke="rgba(255,255,255,0.08)" />
          <line x1="210" y1="14" x2="210" y2="206" stroke="rgba(255,255,255,0.08)" />
          <path d="M210 110 L276 58" stroke={primary} strokeWidth="2" />
          <circle cx="210" cy="110" r="5" fill={primary} />
          <circle cx="276" cy="58" r="4" fill={primary} />
          <circle cx="152" cy="78" r="3.5" fill={secondary} />
          <circle cx="268" cy="148" r="4" fill={secondary} />
          <circle cx="164" cy="158" r="3" fill={primary} />
          <line x1="210" y1="110" x2="152" y2="78" stroke={secondary} strokeOpacity="0.35" strokeDasharray="2 4" />
          <line x1="210" y1="110" x2="268" y2="148" stroke={secondary} strokeOpacity="0.35" strokeDasharray="2 4" />
          <text x="18" y="28" fill="#606878" fontFamily="JetBrains Mono, monospace" fontSize="9" letterSpacing="2">
            RECON.PIPELINE // ACTIVE
          </text>
          <text x="292" y="56" fill={primary} fontFamily="JetBrains Mono, monospace" fontSize="9">
            IP / CERT
          </text>
          <text x="86" y="76" fill={secondary} fontFamily="JetBrains Mono, monospace" fontSize="9">
            SUBDOMAIN
          </text>
          <text x="278" y="152" fill={secondary} fontFamily="JetBrains Mono, monospace" fontSize="9">
            SERVICES
          </text>
        </svg>
      )

    case 'mintflux':
      return (
        <svg viewBox="0 0 360 190" className="h-full w-full" aria-hidden="true">
          <rect width="360" height="190" fill="#06080B" />
          <rect x="26" y="42" width="88" height="106" rx="10" stroke={primary} strokeOpacity="0.45" fill="#0B0E14" />
          <rect x="136" y="28" width="88" height="134" rx="10" stroke={secondary} strokeOpacity="0.55" fill="#0D1219" />
          <rect x="246" y="56" width="88" height="78" rx="10" stroke={primary} strokeOpacity="0.45" fill="#0B0E14" />
          <line x1="114" y1="95" x2="136" y2="95" stroke={primary} strokeWidth="2" />
          <line x1="224" y1="95" x2="246" y2="95" stroke={secondary} strokeWidth="2" />
          <text x="42" y="88" fill={primary} fontFamily="JetBrains Mono, monospace" fontSize="9">JAVAFX</text>
          <text x="38" y="106" fill="#7F889A" fontFamily="JetBrains Mono, monospace" fontSize="8">DESKTOP</text>
          <text x="155" y="78" fill={secondary} fontFamily="JetBrains Mono, monospace" fontSize="9">FLASK</text>
          <text x="150" y="96" fill="#F4F6F9" fontFamily="JetBrains Mono, monospace" fontSize="8">REST API</text>
          <text x="152" y="114" fill="#7F889A" fontFamily="JetBrains Mono, monospace" fontSize="8">MONGODB</text>
          <text x="260" y="92" fill={primary} fontFamily="JetBrains Mono, monospace" fontSize="9">ANDROID</text>
          <text x="268" y="110" fill="#7F889A" fontFamily="JetBrains Mono, monospace" fontSize="8">JAVA</text>
        </svg>
      )

    case 'anox':
      return (
        <svg viewBox="0 0 360 190" className="h-full w-full" aria-hidden="true">
          <rect width="360" height="190" fill="#06080B" />
          {Array.from({ length: 24 }).map((_, i) => {
            const h = 18 + Math.round(Math.abs(Math.sin(i * 0.55)) * 68)
            const x = 36 + i * 12.2
            return (
              <rect
                key={i}
                x={x}
                y={95 - h / 2}
                width="6"
                height={h}
                rx="3"
                fill={i % 3 === 0 ? secondary : primary}
                fillOpacity={0.35 + Math.abs(Math.sin(i * 0.55)) * 0.6}
              />
            )
          })}
          <text x="24" y="28" fill="#606878" fontFamily="JetBrains Mono, monospace" fontSize="9" letterSpacing="2">
            OLLAMA × LLAMA 3 × COQUI TTS
          </text>
        </svg>
      )

    case 'fraudguard':
      return (
        <svg viewBox="0 0 360 190" className="h-full w-full" aria-hidden="true">
          <rect width="360" height="190" fill="#06080B" />
          <path
            d="M180 28 L236 52 V102 C236 134 211 154 180 166 C149 154 124 134 124 102 V52 Z"
            stroke={primary}
            strokeWidth="2"
            fill="#0A1016"
          />
          <rect x="150" y="72" width="60" height="36" rx="6" stroke={secondary} fill="none" strokeWidth="1.5" />
          <line x1="160" y1="86" x2="200" y2="86" stroke={secondary} strokeOpacity="0.6" strokeWidth="2" />
          <line x1="160" y1="96" x2="188" y2="96" stroke={primary} strokeOpacity="0.8" strokeWidth="2" />
          <text x="22" y="28" fill="#606878" fontFamily="JetBrains Mono, monospace" fontSize="9" letterSpacing="2">
            SMS &amp; CALL GUARD
          </text>
        </svg>
      )

    case 'electroguard':
      return (
        <svg viewBox="0 0 360 190" className="h-full w-full" aria-hidden="true">
          <rect width="360" height="190" fill="#06080B" />
          <polyline
            points="24,132 72,126 112,130 148,118 182,46 214,136 258,120 298,122 336,112"
            fill="none"
            stroke={primary}
            strokeWidth="2.4"
          />
          <line x1="24" y1="86" x2="336" y2="86" stroke={secondary} strokeOpacity="0.4" strokeDasharray="5 5" />
          <circle cx="182" cy="46" r="8" fill="none" stroke={secondary} strokeWidth="2" />
          <circle cx="182" cy="46" r="3.5" fill={secondary} />
          <text x="196" y="48" fill={secondary} fontFamily="JetBrains Mono, monospace" fontSize="9">
            ANOMALY
          </text>
          <text x="24" y="28" fill="#606878" fontFamily="JetBrains Mono, monospace" fontSize="9" letterSpacing="2">
            RANDOM FOREST // FLASK
          </text>
        </svg>
      )

    case 'face':
      return (
        <svg viewBox="0 0 360 190" className="h-full w-full" aria-hidden="true">
          <rect width="360" height="190" fill="#06080B" />
          <path d="M120 56 V38 H138 M222 38 H240 V56 M240 134 V152 H222 M138 152 H120 V134" stroke={primary} strokeWidth="2.5" fill="none" />
          <ellipse cx="180" cy="95" rx="34" ry="44" stroke={secondary} strokeOpacity="0.55" fill="none" strokeDasharray="4 4" />
          <circle cx="166" cy="84" r="3" fill={primary} />
          <circle cx="194" cy="84" r="3" fill={primary} />
          <line x1="112" y1="95" x2="248" y2="95" stroke={primary} strokeOpacity="0.5" strokeWidth="1.5" />
          <text x="24" y="28" fill="#606878" fontFamily="JetBrains Mono, monospace" fontSize="9" letterSpacing="2">
            OPENCV // BIOMETRIC SCAN
          </text>
        </svg>
      )

    case 'shield':
      return (
        <svg viewBox="0 0 360 190" className="h-full w-full" aria-hidden="true">
          <rect width="360" height="190" fill="#06080B" />
          <polygon points="180,26 244,62 244,128 180,164 116,128 116,62" fill="#0A0E12" stroke={primary} strokeWidth="2" />
          <polygon points="180,46 226,72 226,118 180,144 134,118 134,72" fill="none" stroke={secondary} strokeOpacity="0.45" strokeWidth="1.2" />
          <circle cx="180" cy="95" r="14" fill="none" stroke={primary} strokeWidth="2" />
          <circle cx="180" cy="95" r="5" fill={primary} />
          <text x="24" y="28" fill="#606878" fontFamily="JetBrains Mono, monospace" fontSize="9" letterSpacing="2">
            CUSTOMTKINTER // SHIELD
          </text>
        </svg>
      )

    default:
      return (
        <svg viewBox="0 0 360 190" className="h-full w-full" aria-hidden="true">
          <rect width="360" height="190" fill="#06080B" />
          <rect x="44" y="46" width="272" height="98" rx="12" fill="#0B0E14" stroke="rgba(255,255,255,0.12)" />
          <circle cx="64" cy="64" r="4" fill={primary} />
          <circle cx="80" cy="64" r="4" fill={secondary} />
          <circle cx="96" cy="64" r="4" fill="rgba(255,255,255,0.2)" />
          <text x="64" y="96" fill={primary} fontFamily="JetBrains Mono, monospace" fontSize="10">
            POST /api/auth/jwt
          </text>
          <text x="64" y="116" fill={secondary} fontFamily="JetBrains Mono, monospace" fontSize="9">
            NODE · EXPRESS · MONGODB ATLAS
          </text>
        </svg>
      )
  }
}
