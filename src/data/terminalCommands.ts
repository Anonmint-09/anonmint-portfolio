import {
  completedCertifications,
  learningRoadmap,
  projects,
} from './portfolioData'
import { isConfiguredLink, siteConfig } from './siteConfig'

export interface TerminalEntry {
  id: string
  type: 'input' | 'output' | 'error' | 'system'
  command?: string
  lines: string[]
  accent?: 'lime' | 'cyan' | 'muted'
}

export const quickCommands = [
  'whoami',
  'cat interests.txt',
  'ls',
  'projects',
  'certs',
  'roadmap',
  'neofetch',
  'help',
] as const

export const initialTerminalEntries: TerminalEntry[] = [
  {
    id: 'init-1',
    type: 'system',
    lines: [
      'ANONMINT Security Lab — Interactive Frontend Simulation v1.0',
      'Safe sandboxed environment. Type "help" to list available commands.',
    ],
    accent: 'muted',
  },
  {
    id: 'init-2',
    type: 'input',
    command: 'whoami',
    lines: [],
  },
  {
    id: 'init-3',
    type: 'output',
    lines: ['Karim Shaikh', 'Cybersecurity Enthusiast'],
    accent: 'lime',
  },
  {
    id: 'init-4',
    type: 'input',
    command: 'cat interests.txt',
    lines: [],
  },
  {
    id: 'init-5',
    type: 'output',
    lines: ['Red Team', 'Purple Team', 'Web Security', 'Network Security', 'Python Automation'],
    accent: 'cyan',
  },
]

export const allCommandNames = [
  'help',
  'whoami',
  'ls',
  'cat interests.txt',
  'cat mission.txt',
  'cat stack.txt',
  'cat lab.log',
  'projects',
  'certs',
  'roadmap',
  'status',
  'neofetch',
  'nmap --demo',
  'contact',
  'date',
  'clear',
]

export function executeSimulatedCommand(raw: string): {
  clear?: boolean
  lines?: string[]
  accent?: 'lime' | 'cyan' | 'muted'
  type?: 'output' | 'error'
} {
  const cmd = raw.trim().toLowerCase()
  if (!cmd) return { lines: [], type: 'output' }

  if (cmd === 'clear') {
    return { clear: true }
  }

  switch (cmd) {
    case 'help':
      return {
        accent: 'cyan',
        lines: [
          'Available safe commands:',
          '  whoami             Display operator identity',
          '  ls                 List virtual lab files',
          '  cat interests.txt  Core cybersecurity interests',
          '  cat mission.txt    ANONMINT guiding philosophy',
          '  cat stack.txt      Technical ecosystem overview',
          '  cat lab.log        Recent lab focus areas',
          '  projects           List featured ANONMINT projects',
          '  certs              Show completed certifications',
          '  roadmap            Show planned learning trajectory',
          '  status             Current system status readout',
          '  nmap --demo        Simulated safe recon visualization',
          '  neofetch           Display stylized profile summary',
          '  contact            Show contact & social placeholders',
          '  date               Show current local timestamp',
          '  clear              Clear terminal output',
        ],
      }

    case 'whoami':
      return {
        accent: 'lime',
        lines: [
          'Karim Shaikh',
          'Alias: ANONMINT',
          'Role: Computer Engineering Student | Software Developer | Cybersecurity Enthusiast',
        ],
      }

    case 'ls':
    case 'ls -la':
      return {
        accent: 'cyan',
        lines: [
          'interests.txt    mission.txt    stack.txt    lab.log',
          'projects/        certs/         roadmap/',
        ],
      }

    case 'cat interests.txt':
      return {
        accent: 'cyan',
        lines: ['Red Team', 'Purple Team', 'Web Security', 'Network Security', 'Python Automation'],
      }

    case 'cat mission.txt':
      return {
        accent: 'lime',
        lines: [
          `"${siteConfig.tagline}"`,
          'Build resilient software. Understand how systems fail.',
          'Secure modern infrastructure. Never stop exploring.',
        ],
      }

    case 'cat stack.txt':
      return {
        accent: 'muted',
        lines: [
          '[LANG]  Python · Java · JavaScript · SQL',
          '[WEB]   HTML5 · CSS3 · Flask · Node.js · Express.js · REST APIs',
          '[APP]   JavaFX · Android Java · CustomTkinter',
          '[DATA]  MongoDB · SQLite · Firebase Firestore',
          '[SEC]   Kali Linux · Linux · Networking · Recon · TryHackMe · Burp Suite (learning)',
          '[DEV]   Git · GitHub · VS Code · Android Studio · VirtualBox · Postman',
        ],
      }

    case 'cat lab.log':
      return {
        accent: 'muted',
        lines: [
          '[SIM] Lab Environment : VirtualBox / Linux / Kali Linux',
          '[SIM] Recon Track     : IP, cert, subdomain & service discovery concepts',
          '[SIM] Web Track       : Request inspection & Burp Suite exploration',
          '[SIM] Practice Track  : TryHackMe rooms & networking exercises',
        ],
      }

    case 'projects':
      return {
        accent: 'lime',
        lines: projects.map(
          (p) => `[${p.number}] ${p.title.padEnd(24, ' ')} — ${p.categoryLabel} (${p.status})`,
        ),
      }

    case 'certs':
      return {
        accent: 'cyan',
        lines: [
          'Completed Credentials:',
          ...completedCertifications.map((c) => `  ✓ ${c.issuer} — ${c.title}`),
        ],
      }

    case 'roadmap':
      return {
        accent: 'muted',
        lines: [
          'Planned Learning Roadmap:',
          ...learningRoadmap.map((r) => `  ○ ${r.title.padEnd(26, ' ')} [${r.stage}]`),
        ],
      }

    case 'status':
      return {
        accent: 'lime',
        lines: [
          'SYSTEM   : ANONMINT Core Online',
          'MODE     : Simulated Frontend Lab',
          'MINDSET  : Curious & Disciplined',
          'FOCUS    : Full-Stack Engineering × Cybersecurity',
          'CLOSING  : Stay Curious. Keep Building. Never Stop Exploring.',
        ],
      }

    case 'nmap --demo':
    case 'nmap':
      return {
        accent: 'cyan',
        lines: [
          'NOTE: Simulated educational visualization — no real network scan performed.',
          'Scanning target: anonmint.local (virtual sandbox)',
          '  LAYER  SERVICE          STATE',
          '  01     Identity Module  ONLINE',
          '  02     ReconMint Spec   ACTIVE REBUILD',
          '  03     MintFlux API     DESIGNED',
          '  04     Security Lab     SIMULATED',
          'Completed safely in 0.00s (frontend demo).',
        ],
      }

    case 'neofetch':
      return {
        accent: 'lime',
        lines: [
          '      /\\        anonmint@security-lab',
          '     /  \\       ----------------------',
          '    / /\\ \\      Creator : Karim Shaikh',
          '   / /__\\ \\     Brand   : ANONMINT',
          '  /_/____\\_\\    Focus   : Dev × Security',
          '  [SHIELD ON]   Lab OS  : Linux / Kali (simulated)',
          '                Status  : Building the future',
        ],
      }

    case 'contact':
      return {
        accent: 'cyan',
        lines: [
          `Email     : ${isConfiguredLink(siteConfig.links.email) ? siteConfig.links.email : '[Configure in src/data/siteConfig.ts]'}`,
          `GitHub    : ${isConfiguredLink(siteConfig.links.github) ? siteConfig.links.github : '[Configure in src/data/siteConfig.ts]'}`,
          `LinkedIn  : ${isConfiguredLink(siteConfig.links.linkedin) ? siteConfig.links.linkedin : '[Configure in src/data/siteConfig.ts]'}`,
          `Instagram : ${isConfiguredLink(siteConfig.links.instagram) ? siteConfig.links.instagram : '[Configure in src/data/siteConfig.ts]'}`,
        ],
      }

    case 'date':
      return {
        accent: 'muted',
        lines: [new Date().toString()],
      }

    case 'sudo':
    case 'sudo su':
    case 'rm -rf /':
      return {
        type: 'error',
        lines: [
          'Nice try. This is a safe frontend simulation.',
          'Root access denied — curiosity acknowledged.',
        ],
      }

    default:
      return {
        type: 'error',
        lines: [`Command not found: "${raw.trim()}". Type "help" to see available commands.`],
      }
  }
}
