export const heroRoles = [
  'Cybersecurity Enthusiast',
  'Software Developer',
  'Python Developer',
  'Full-Stack Developer',
  'Security Researcher',
  'Future Red/Purple Team Engineer',
] as const

export const heroTerminalLines = [
  '> Initializing ANONMINT...',
  '> Loading developer profile...',
  '> Systems: ONLINE',
  '> Status: Building the future.',
] as const

export const aboutDomains = [
  {
    code: '01',
    title: 'Computer Engineering',
    description: 'Academic grounding in computer systems, architecture, logic, and disciplined engineering workflows.',
  },
  {
    code: '02',
    title: 'Python & Automation',
    description: 'Building intelligent assistants, data pipelines, desktop tools, ML prototypes, and security scripts.',
  },
  {
    code: '03',
    title: 'Full-Stack Development',
    description: 'Designing REST APIs, Flask and Node.js backends, JavaFX/Android clients, and database-backed apps.',
  },
  {
    code: '04',
    title: 'Linux & Kali Linux',
    description: 'Working comfortably inside terminal-driven Linux environments for labs, scripting, and exploration.',
  },
  {
    code: '05',
    title: 'Networking Fundamentals',
    description: 'Understanding packets, protocols, DNS, routing, and service discovery from the ground up.',
  },
  {
    code: '06',
    title: 'Cybersecurity & Ethical Hacking',
    description: 'Exploring reconnaissance, vulnerability assessment, web security, and offensive/defensive thinking.',
  },
] as const

export const ethosPillars = [
  {
    verb: 'BUILDING',
    accent: '#B6FF00',
    note: 'Full-stack platforms, AI assistants, automation tools, and Android/desktop apps.',
  },
  {
    verb: 'BREAKING',
    accent: '#00E5FF',
    note: 'Thinking adversarially through labs, reconnaissance workflows, and vulnerability research.',
  },
  {
    verb: 'SECURING',
    accent: '#B6FF00',
    note: 'Applying defense-in-depth mindset, authentication practices, and network fundamentals.',
  },
  {
    verb: 'INNOVATING',
    accent: '#00E5FF',
    note: 'Connecting engineering rigor with curiosity to build practical, future-focused systems.',
  },
] as const

export interface SkillItem {
  name: string
  note: string
  tag?: string
}

export interface SkillCategory {
  id: string
  title: string
  code: string
  accent: 'lime' | 'cyan'
  summary: string
  items: SkillItem[]
}

export const skillCategories: SkillCategory[] = [
  {
    id: 'programming',
    title: 'Programming',
    code: 'SYS.01',
    accent: 'lime',
    summary: 'Core languages used across software systems, automation, backend APIs, and data querying.',
    items: [
      { name: 'Python', note: 'Automation, Flask APIs, ML & AI tools' },
      { name: 'Java', note: 'JavaFX desktop apps & Android development' },
      { name: 'JavaScript', note: 'Interactive UIs & Node.js server logic' },
      { name: 'SQL', note: 'Relational schemas & structured queries' },
    ],
  },
  {
    id: 'frontend',
    title: 'Frontend',
    code: 'UI.02',
    accent: 'cyan',
    summary: 'Building responsive web interfaces and desktop UI experiences with clean structure.',
    items: [
      { name: 'HTML5', note: 'Semantic document architecture' },
      { name: 'CSS3', note: 'Responsive layouts, motion & visual polish' },
      { name: 'JavaScript', note: 'Dynamic DOM, state & API integration' },
      { name: 'JavaFX', note: 'Cross-platform desktop client interfaces' },
    ],
  },
  {
    id: 'backend',
    title: 'Backend',
    code: 'API.03',
    accent: 'lime',
    summary: 'Server-side services, structured REST endpoints, and authentication workflows.',
    items: [
      { name: 'Flask', note: 'Python REST backends & ML web services' },
      { name: 'Node.js', note: 'Event-driven JavaScript runtime' },
      { name: 'Express.js', note: 'Routing, middleware & API architecture' },
      { name: 'REST APIs', note: 'Client-server contracts & JSON pipelines' },
    ],
  },
  {
    id: 'databases',
    title: 'Databases',
    code: 'DB.04',
    accent: 'cyan',
    summary: 'Document, embedded relational, and cloud-synced storage tailored per project.',
    items: [
      { name: 'MongoDB', note: 'Atlas cloud collections & flexible documents' },
      { name: 'SQLite', note: 'Lightweight embedded relational persistence' },
      { name: 'Firebase Firestore', note: 'Real-time cloud database integration' },
    ],
  },
  {
    id: 'cybersecurity',
    title: 'Cybersecurity',
    code: 'SEC.05',
    accent: 'lime',
    summary: 'Hands-on security exploration spanning recon, Linux, networking, and lab practice.',
    items: [
      { name: 'Kali Linux', note: 'Dedicated security & lab environment' },
      { name: 'Linux', note: 'CLI fluency, filesystem & process basics' },
      { name: 'Networking', note: 'TCP/IP, DNS, ports & traffic concepts' },
      { name: 'Reconnaissance', note: 'Public OSINT & surface mapping concepts' },
      { name: 'Vulnerability Assessment', note: 'Structured weakness discovery mindset' },
      { name: 'Penetration Testing Fundamentals', note: 'Methodologies & controlled lab practice' },
      { name: 'TryHackMe', note: 'Guided rooms & continuous lab training' },
      { name: 'Burp Suite', note: 'Web proxy & request inspection', tag: 'Learning / Exploration' },
    ],
  },
  {
    id: 'tools',
    title: 'Tools',
    code: 'DEV.06',
    accent: 'cyan',
    summary: 'Everyday engineering, virtualization, testing, and version control toolkit.',
    items: [
      { name: 'Git', note: 'Source control & branching workflows' },
      { name: 'GitHub', note: 'Repository hosting & collaboration' },
      { name: 'VS Code', note: 'Primary development workspace' },
      { name: 'Android Studio', note: 'Native Android Java builds & testing' },
      { name: 'VirtualBox', note: 'Isolated Linux & security lab VMs' },
      { name: 'Postman', note: 'REST endpoint inspection & testing' },
    ],
  },
]

export type ProjectCategory = 'All' | 'Cybersecurity' | 'Full-Stack' | 'AI & ML' | 'Android & Desktop'

export interface ProjectItem {
  id: string
  number: string
  title: string
  subtitle: string
  categoryLabel: string
  filterCategory: Exclude<ProjectCategory, 'All'>
  status: string
  accent: 'lime' | 'cyan'
  visualType:
    | 'recon'
    | 'mintflux'
    | 'anox'
    | 'fraudguard'
    | 'electroguard'
    | 'face'
    | 'shield'
    | 'web'
  shortDescription: string
  fullDescription: string
  techStack: string[]
  features: string[]
  architectureNote?: string
  evolution?: {
    phase: string
    title: string
    detail: string
  }[]
  /** Replace with actual URLs in the future — intentionally empty so no fake links exist */
  githubUrl: string
  liveDemoUrl: string
  featured?: boolean
}

export const projects: ProjectItem[] = [
  {
    id: 'reconmint',
    number: '01',
    title: 'ReconMint',
    subtitle: 'Intelligence & Reconnaissance Platform',
    categoryLabel: 'Cybersecurity / Reconnaissance',
    filterCategory: 'Cybersecurity',
    status: 'Fresh Implementation',
    accent: 'lime',
    visualType: 'recon',
    featured: true,
    shortDescription:
      'An intelligence and reconnaissance platform focused on collecting and organizing publicly available security intelligence.',
    fullDescription:
      'ReconMint is a flagship ANONMINT initiative centered on structured reconnaissance and publicly available intelligence organization. It evolved from an earlier dataset-based prototype into a fresh implementation architected for cleaner modular discovery pipelines and continuous collection.',
    techStack: ['Reconnaissance', 'OSINT', 'Python', 'Web Crawling', 'Service Discovery'],
    features: [
      'IP intelligence aggregation and organization',
      'Certificate intelligence inspection',
      'Subdomain discovery workflow',
      'Service discovery mapping',
      'Web crawling for structured asset context',
      'Continuous intelligence collection design',
    ],
    architectureNote:
      'Designed to unify discrete discovery signals into an organized intelligence view rather than fragmented manual lookups.',
    evolution: [
      {
        phase: 'V0 · Earlier Prototype',
        title: 'Dataset-Based Prototype',
        detail:
          'Started as a dataset-oriented experiment exploring how reconnaissance attributes could be structured, stored, and queried in one place.',
      },
      {
        phase: 'V1 · Current Direction',
        title: 'Fresh Implementation',
        detail:
          'Rebuilt from the ground up toward modular IP, certificate, subdomain, service discovery, web crawling, and continuous collection workflows.',
      },
    ],
    githubUrl: '',
    liveDemoUrl: '',
  },
  {
    id: 'mintflux',
    number: '02',
    title: 'MintFlux',
    subtitle: 'Cross-Platform Project Management Ecosystem',
    categoryLabel: 'Full-Stack Development / Project Management',
    filterCategory: 'Full-Stack',
    status: 'Multi-Platform Build',
    accent: 'cyan',
    visualType: 'mintflux',
    shortDescription:
      'A cross-platform project management ecosystem connecting desktop, Android, and a Flask + MongoDB Atlas backend.',
    fullDescription:
      'MintFlux brings together desktop and mobile clients over a shared REST API backend. Built to support both solo planning and collaborative team execution with role-based permissions separating project leaders and members.',
    techStack: ['JavaFX', 'Android Java', 'Python Flask', 'MongoDB Atlas', 'REST APIs'],
    features: [
      'Individual project workspaces',
      'Collaborative team projects',
      'Role-based permissions system',
      'Leader and member functionality',
      'Structured task management',
      'Shared REST API integration across platforms',
    ],
    architectureNote:
      'Unified Python Flask API communicating with MongoDB Atlas to serve both the JavaFX desktop client and Android Java app.',
    githubUrl: '',
    liveDemoUrl: '',
  },
  {
    id: 'anox',
    number: '03',
    title: 'ANOX Voice Assistant',
    subtitle: 'Local Intelligent Voice Assistant',
    categoryLabel: 'Artificial Intelligence / Automation',
    filterCategory: 'AI & ML',
    status: 'Local AI Build',
    accent: 'lime',
    visualType: 'anox',
    shortDescription:
      'A locally running intelligent voice assistant developed under the Anonmint brand with local LLM reasoning and TTS.',
    fullDescription:
      'ANOX explores private, locally hosted AI interaction without relying solely on external cloud APIs. Powered by Ollama running Llama 3 alongside Coqui TTS and a custom desktop GUI for responsive voice workflows.',
    techStack: ['Python', 'Coqui TTS', 'Ollama', 'Llama 3', 'Custom GUI'],
    features: [
      'Voice-driven interaction flow',
      'Neural text-to-speech via Coqui TTS',
      'Local AI integration with Ollama & Llama 3',
      'Custom GUI designed for Anonmint identity',
      'Ongoing smart control development',
    ],
    githubUrl: '',
    liveDemoUrl: '',
  },
  {
    id: 'fraudguard',
    number: '04',
    title: 'FraudGuard',
    subtitle: 'SMS & Call Fraud Detection Concept',
    categoryLabel: 'Android Development / Security',
    filterCategory: 'Android & Desktop',
    status: 'App Concept / In Progress',
    accent: 'cyan',
    visualType: 'fraudguard',
    shortDescription:
      'An Android application concept designed to detect suspicious SMS messages and potentially fraudulent calls.',
    fullDescription:
      'FraudGuard focuses on everyday mobile safety — exploring how local Android persistence and suspicious-pattern detection can help users flag questionable SMS messages and calls before acting on them.',
    techStack: ['Android', 'Java', 'Room Database', 'Firebase (planned)'],
    features: [
      'Suspicious SMS message inspection concept',
      'Potentially fraudulent call flagging concept',
      'Local persistence using Room Database',
      'Firebase integration planned for cloud sync',
    ],
    githubUrl: '',
    liveDemoUrl: '',
  },
  {
    id: 'electroguard',
    number: '05',
    title: 'ElectroGuard V2',
    subtitle: 'Electricity Theft Detection System',
    categoryLabel: 'Machine Learning / Flask',
    filterCategory: 'AI & ML',
    status: 'ML Web Project',
    accent: 'lime',
    visualType: 'electroguard',
    shortDescription:
      'An electricity theft detection project combining a Flask web layer, SQLite storage, and a Random Forest Classifier.',
    fullDescription:
      'ElectroGuard V2 applies supervised machine learning to energy consumption patterns to flag anomalous usage associated with potential electricity theft, wrapped inside a lightweight Python Flask web interface.',
    techStack: ['Python', 'Flask', 'SQLite', 'Random Forest Classifier'],
    features: [
      'Random Forest classification pipeline',
      'Flask web application backend',
      'SQLite data persistence',
      'Structured anomaly evaluation workflow',
    ],
    githubUrl: '',
    liveDemoUrl: '',
  },
  {
    id: 'face-attendance',
    number: '06',
    title: 'Face Attendance System',
    subtitle: 'Computer Vision Attendance Automation',
    categoryLabel: 'Computer Vision / Automation',
    filterCategory: 'AI & ML',
    status: 'Automation Build',
    accent: 'cyan',
    visualType: 'face',
    shortDescription:
      'An automated attendance management system powered by facial recognition, OpenCV, and Flask.',
    fullDescription:
      'Designed to streamline repetitive attendance tracking using real-time face encoding and matching. Combines OpenCV frame handling, face_recognition embeddings, NumPy array operations, Flask routing, and SQLite records.',
    techStack: ['Python', 'Flask', 'OpenCV', 'face_recognition', 'SQLite', 'NumPy'],
    features: [
      'Real-time facial recognition workflow',
      'Flask-based management interface',
      'SQLite attendance log persistence',
      'OpenCV and NumPy processing pipeline',
    ],
    githubUrl: '',
    liveDemoUrl: '',
  },
  {
    id: 'anonmint-shield',
    number: '07',
    title: 'Anonmint Shield',
    subtitle: 'Desktop Security Application Concept',
    categoryLabel: 'Desktop Application / Security',
    filterCategory: 'Android & Desktop',
    status: 'Desktop Concept',
    accent: 'lime',
    visualType: 'shield',
    shortDescription:
      'A desktop application concept built using Python and CustomTkinter under the Anonmint ecosystem.',
    fullDescription:
      'Anonmint Shield explores modern dark-themed desktop security utility design using Python and CustomTkinter, focused on creating clean, focused tooling interfaces for future defensive features.',
    techStack: ['Python', 'CustomTkinter', 'Desktop UI'],
    features: [
      'Modern dark desktop interface with CustomTkinter',
      'Modular Python application concept',
      'Part of the Anonmint utility ecosystem',
    ],
    githubUrl: '',
    liveDemoUrl: '',
  },
  {
    id: 'anonmint-web',
    number: '08',
    title: 'Anonmint Web Ecosystem',
    subtitle: 'Full-Stack Web Experiments & Auth APIs',
    categoryLabel: 'Full-Stack Web Development',
    filterCategory: 'Full-Stack',
    status: 'Ongoing Experiments',
    accent: 'cyan',
    visualType: 'web',
    shortDescription:
      'Web development experiments and applications centered on authentication, APIs, and database integration.',
    fullDescription:
      'An evolving sandbox of web applications and backend services exploring Node.js, Express.js, MongoDB Atlas, and JWT-based authentication patterns for secure full-stack engineering.',
    techStack: ['Node.js', 'Express.js', 'MongoDB Atlas', 'JWT Authentication'],
    features: [
      'JWT-based authentication experiments',
      'REST API design with Express.js',
      'MongoDB Atlas cloud database integration',
      'Reusable full-stack backend patterns',
    ],
    githubUrl: '',
    liveDemoUrl: '',
  },
]

export const securityLabDomains = [
  {
    code: 'LAB-01',
    title: 'Reconnaissance',
    detail: 'Studying passive & public OSINT workflows, subdomain discovery, and surface awareness.',
  },
  {
    code: 'LAB-02',
    title: 'Linux Environments',
    detail: 'Operating inside Linux & Kali Linux VMs for command-line fluency and repeatable testing.',
  },
  {
    code: 'LAB-03',
    title: 'Networking Experiments',
    detail: 'Hands-on inspection of TCP/IP layers, DNS resolution, ports, and protocol behavior.',
  },
  {
    code: 'LAB-04',
    title: 'Web Security Learning',
    detail: 'Exploring HTTP request/response lifecycles, auth flows, and Burp Suite basics.',
  },
  {
    code: 'LAB-05',
    title: 'Vulnerability Assessment',
    detail: 'Learning how to systematically identify, document, and reason about weaknesses.',
  },
  {
    code: 'LAB-06',
    title: 'Ethical Hacking Labs',
    detail: 'Practicing fundamentals strictly inside authorized virtualized lab setups.',
  },
  {
    code: 'LAB-07',
    title: 'TryHackMe Journey',
    detail: 'Building consistent hands-on habits through guided cybersecurity rooms and challenges.',
  },
] as const

export interface CertificationItem {
  title: string
  issuer: string
  domain: string
  accent: 'lime' | 'cyan'
}

export const completedCertifications: CertificationItem[] = [
  {
    title: 'Networking Basics',
    issuer: 'Cisco',
    domain: 'Networking',
    accent: 'cyan',
  },
  {
    title: 'Introduction to Cybersecurity',
    issuer: 'Cisco',
    domain: 'Cybersecurity',
    accent: 'lime',
  },
  {
    title: 'Linux Unhatched',
    issuer: 'Cisco',
    domain: 'Linux Systems',
    accent: 'cyan',
  },
  {
    title: 'Threat Landscape 3.0',
    issuer: 'Fortinet',
    domain: 'Threat Intelligence',
    accent: 'lime',
  },
  {
    title: 'Data Literacy',
    issuer: 'IBM SkillsBuild',
    domain: 'Data Foundations',
    accent: 'cyan',
  },
  {
    title: 'Cyber Job Simulation',
    issuer: 'Deloitte',
    domain: 'Security Practice',
    accent: 'lime',
  },
]

export interface RoadmapItem {
  title: string
  stage: string
  focus: string
}

export const learningRoadmap: RoadmapItem[] = [
  {
    title: 'CompTIA Network+',
    stage: 'Foundation Track',
    focus: 'Vendor-neutral networking architecture, troubleshooting & operations.',
  },
  {
    title: 'CCNA',
    stage: 'Infrastructure Track',
    focus: 'Enterprise routing, switching, IP connectivity & security fundamentals.',
  },
  {
    title: 'CompTIA Security+',
    stage: 'Core Security Track',
    focus: 'Threats, risk management, architecture, and defensive controls.',
  },
  {
    title: 'Advanced Python',
    stage: 'Engineering Track',
    focus: 'Asynchronous automation, tooling architecture & security scripting.',
  },
  {
    title: 'Web Application Security',
    stage: 'AppSec Track',
    focus: 'OWASP methodology, request interception, auth hardening & API defense.',
  },
  {
    title: 'Penetration Testing',
    stage: 'Offensive Track',
    focus: 'Structured authorized testing, reporting & real-world attack surfaces.',
  },
  {
    title: 'Red Team / Purple Team',
    stage: 'Specialization Goal',
    focus: 'Adversary emulation paired with detection engineering and collaboration.',
  },
]

export interface JourneyMilestone {
  step: string
  title: string
  phase: string
  description: string
  accent: 'lime' | 'cyan'
}

export const journeyTimeline: JourneyMilestone[] = [
  {
    step: '01',
    title: 'Computer Engineering Student',
    phase: 'Origin',
    description:
      'Building a strong academic foundation in computing, hardware-software concepts, and analytical problem-solving.',
    accent: 'lime',
  },
  {
    step: '02',
    title: 'Programming Fundamentals',
    phase: 'Foundation',
    description:
      'Learning how logic, data structures, control flow, and clean code turn abstract ideas into working software.',
    accent: 'cyan',
  },
  {
    step: '03',
    title: 'Python Development',
    phase: 'Velocity',
    description:
      'Adopting Python for automation, Flask backends, machine learning prototypes, computer vision, and local AI.',
    accent: 'lime',
  },
  {
    step: '04',
    title: 'Linux & Networking',
    phase: 'Systems',
    description:
      'Stepping beyond high-level abstractions into Linux environments, Kali Linux labs, TCP/IP, DNS, and Cisco fundamentals.',
    accent: 'cyan',
  },
  {
    step: '05',
    title: 'Full-Stack Development',
    phase: 'Architecture',
    description:
      'Connecting frontend web, JavaFX desktop, and Android Java clients with Flask, Node.js, Express, MongoDB Atlas, and SQLite.',
    accent: 'lime',
  },
  {
    step: '06',
    title: 'Cybersecurity Exploration',
    phase: 'Security Lens',
    description:
      'Shifting perspective to ask how systems break: practicing on TryHackMe, exploring Burp Suite, recon, and threat landscapes.',
    accent: 'cyan',
  },
  {
    step: '07',
    title: 'Building Real-World Projects',
    phase: 'Execution',
    description:
      'Bringing development and security together under ANONMINT — from ReconMint and MintFlux to ANOX, FraudGuard, and ElectroGuard V2.',
    accent: 'lime',
  },
  {
    step: '08',
    title: 'Future Security Engineer',
    phase: 'Horizon',
    description:
      'Advancing toward Network+, CCNA, Security+, web security, penetration testing, and Red/Purple Team engineering.',
    accent: 'cyan',
  },
]
