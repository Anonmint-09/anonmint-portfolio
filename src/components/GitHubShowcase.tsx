import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowUpRight, Code2, GitBranch, Info, Star } from 'lucide-react'
import { GithubIcon } from './BrandIcons'
import { projects } from '../data/portfolioData'
import { isConfiguredLink, siteConfig } from '../data/siteConfig'
import { SectionHeader } from './SectionHeader'

interface GitHubProfile {
  login: string
  public_repos: number
  followers: number
  html_url: string
  bio: string | null
}

interface GitHubRepo {
  id: number
  name: string
  description: string | null
  html_url: string
  language: string | null
  stargazers_count: number
  forks_count: number
}

// Purely decorative grid pattern for unconfigured placeholder mode
const placeholderCells = Array.from({ length: 168 }).map((_, i) => (i * 17 + (i % 7) * 5) % 4)

export function GitHubShowcase() {
  const username = siteConfig.githubUsername.trim()
  const [profile, setProfile] = useState<GitHubProfile | null>(null)
  const [repos, setRepos] = useState<GitHubRepo[]>([])
  const [loading, setLoading] = useState(Boolean(username))
  const [error, setError] = useState('')
  const [notice, setNotice] = useState('')

  useEffect(() => {
    if (!username) return
    let cancelled = false

    const load = async () => {
      setLoading(true)
      setError('')
      try {
        const [pRes, rRes] = await Promise.all([
          fetch(`https://api.github.com/users/${encodeURIComponent(username)}`),
          fetch(
            `https://api.github.com/users/${encodeURIComponent(username)}/repos?sort=updated&per_page=6`,
          ),
        ])
        if (!pRes.ok) throw new Error('Unable to load GitHub profile.')
        const pData: GitHubProfile = await pRes.json()
        const rData: GitHubRepo[] = rRes.ok ? await rRes.json() : []
        if (!cancelled) {
          setProfile(pData)
          setRepos(Array.isArray(rData) ? rData : [])
        }
      } catch (err) {
        if (!cancelled) {
          setError(err instanceof Error ? err.message : 'GitHub fetch failed.')
        }
      } finally {
        if (!cancelled) setLoading(false)
      }
    }

    load()
    return () => {
      cancelled = true
    }
  }, [username])

  const handleProfileClick = () => {
    if (profile?.html_url) {
      window.open(profile.html_url, '_blank', 'noopener,noreferrer')
    } else if (isConfiguredLink(siteConfig.links.github)) {
      window.open(siteConfig.links.github, '_blank', 'noopener,noreferrer')
    } else {
      setNotice('Set githubUsername or links.github in src/data/siteConfig.ts to activate live profile data.')
    }
  }

  return (
    <section
      id="github"
      className="relative overflow-hidden border-t border-white/[0.06] bg-[#050505] py-24 sm:py-32"
    >
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeader
            index="07"
            eyebrow="Open Source & Activity"
            title="GitHub &"
            highlight="development log."
            accent="cyan"
            description="Wired to load live public GitHub data automatically once a real handle is configured in siteConfig.ts. Until then, clean placeholders are shown transparently."
          />

          <button
            type="button"
            onClick={handleProfileClick}
            className="inline-flex items-center gap-2.5 self-start rounded-full border border-white/15 bg-white/[0.04] px-5 py-3 font-mono text-xs font-semibold tracking-[0.16em] text-white uppercase transition hover:border-[#B6FF00] hover:text-[#B6FF00]"
          >
            <GithubIcon className="h-4 w-4" />
            <span>{username ? `@${username}` : 'GitHub Profile (Placeholder)'}</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </button>
        </div>

        {notice && (
          <p className="mt-4 inline-flex items-center gap-2 rounded-lg border border-[#B6FF00]/25 bg-[#B6FF00]/[0.06] px-4 py-2 font-mono text-[11px] text-[#D7FF6E]">
            <Info className="h-3.5 w-3.5 shrink-0" />
            {notice}
          </p>
        )}

        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Left Contribution Matrix Panel */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.55 }}
            className="rounded-3xl border border-white/[0.09] bg-[#0A0B10] p-6 sm:p-7 lg:col-span-7"
          >
            <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
              <div>
                <h3 className="font-display text-lg font-bold text-white">
                  Contribution Graph
                </h3>
                <p className="font-mono text-[10px] tracking-[0.18em] text-[#6F7889] uppercase">
                  {profile
                    ? `Live public profile · ${profile.public_repos} public repos`
                    : 'Placeholder Matrix — No Fake Commit Counts Displayed'}
                </p>
              </div>
              <span className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 font-mono text-[9px] tracking-[0.16em] text-[#00E5FF] uppercase">
                {profile ? 'LIVE API' : 'AWAITING HANDLE'}
              </span>
            </div>

            {/* Clean grid preview */}
            <div className="overflow-x-auto pb-2">
              <div className="grid min-w-[460px] grid-cols-24 gap-1.5">
                {placeholderCells.map((lvl, idx) => {
                  const color = !profile
                    ? lvl === 0
                      ? 'bg-white/[0.035]'
                      : lvl === 1
                        ? 'bg-white/[0.07]'
                        : lvl === 2
                          ? 'bg-[#B6FF00]/[0.12]'
                          : 'bg-[#00E5FF]/[0.16]'
                    : lvl === 0
                      ? 'bg-white/[0.05]'
                      : lvl === 1
                        ? 'bg-[#B6FF00]/25'
                        : lvl === 2
                          ? 'bg-[#B6FF00]/55'
                          : 'bg-[#B6FF00]/85'
                  return (
                    <span
                      key={idx}
                      aria-hidden="true"
                      className={`aspect-square rounded-[3px] ${color}`}
                    />
                  )
                })}
              </div>
            </div>

            <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.07] pt-4 font-mono text-[10px] text-[#7A8496]">
              <span>
                {profile
                  ? `Connected to github.com/${profile.login}`
                  : 'Configure githubUsername in src/data/siteConfig.ts to activate.'}
              </span>
              <div className="flex items-center gap-1.5">
                <span>Less</span>
                <span className="h-2.5 w-2.5 rounded-[2px] bg-white/[0.05]" />
                <span className="h-2.5 w-2.5 rounded-[2px] bg-[#B6FF00]/25" />
                <span className="h-2.5 w-2.5 rounded-[2px] bg-[#B6FF00]/55" />
                <span className="h-2.5 w-2.5 rounded-[2px] bg-[#B6FF00]/85" />
                <span>More</span>
              </div>
            </div>
          </motion.div>

          {/* Right Profile & Activity Summary */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.55, delay: 0.08 }}
            className="flex flex-col justify-between rounded-3xl border border-white/[0.09] bg-[#0A0B10] p-6 sm:p-7 lg:col-span-5"
          >
            <div>
              <p className="font-mono text-[10px] tracking-[0.22em] text-[#B6FF00] uppercase">
                Programming Focus
              </p>
              <h3 className="mt-2 font-display text-2xl font-bold text-white">
                Primary Build Stack
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#98A0B0]">
                Active work spans Python automation &amp; Flask backends, Java / JavaFX &amp; Android
                ecosystems, Node.js/Express APIs, and hands-on Linux security exploration.
              </p>

              <div className="mt-6 space-y-2.5">
                {[
                  { label: 'Core Languages', val: 'Python · Java · JavaScript · SQL' },
                  { label: 'Backend & APIs', val: 'Flask · Node.js · Express · REST' },
                  { label: 'Security Lab', val: 'Kali Linux · TryHackMe · Recon' },
                ].map((row) => (
                  <div
                    key={row.label}
                    className="flex flex-col justify-between gap-1 rounded-xl border border-white/[0.06] bg-[#06070A] px-4 py-3 sm:flex-row sm:items-center"
                  >
                    <span className="font-mono text-[10px] tracking-[0.14em] text-[#6F7889] uppercase">
                      {row.label}
                    </span>
                    <span className="font-mono text-xs text-white">{row.val}</span>
                  </div>
                ))}
              </div>
            </div>

            {error && (
              <p className="mt-4 font-mono text-xs text-[#FF6B6B]">{error}</p>
            )}
            {loading && (
              <p className="mt-4 font-mono text-xs text-[#00E5FF]">Fetching live GitHub data…</p>
            )}
          </motion.div>
        </div>

        {/* Featured Repositories Showcase */}
        <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {repos.length > 0
            ? repos.map((repo) => (
                <a
                  key={repo.id}
                  href={repo.html_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#0A0B10] p-5 transition hover:border-[#B6FF00]/50 hover:bg-[#0E1117]"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <Code2 className="h-4 w-4 text-[#B6FF00]" />
                      <ArrowUpRight className="h-4 w-4 text-[#606878] transition group-hover:text-[#B6FF00]" />
                    </div>
                    <h4 className="mt-3 font-mono text-sm font-semibold text-white">
                      {repo.name}
                    </h4>
                    <p className="mt-2 line-clamp-2 text-xs text-[#98A0B0]">
                      {repo.description || 'Public GitHub repository.'}
                    </p>
                  </div>
                  <div className="mt-4 flex items-center gap-4 font-mono text-[10px] text-[#7A8496]">
                    {repo.language && <span className="text-[#00E5FF]">{repo.language}</span>}
                    <span className="inline-flex items-center gap-1">
                      <Star className="h-3 w-3" /> {repo.stargazers_count}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <GitBranch className="h-3 w-3" /> {repo.forks_count}
                    </span>
                  </div>
                </a>
              ))
            : projects.slice(0, 3).map((proj) => (
                <div
                  key={proj.id}
                  className="flex flex-col justify-between rounded-2xl border border-dashed border-white/12 bg-[#08090D] p-5"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-[10px] tracking-[0.18em] text-[#606878] uppercase">
                        Repo Slot {proj.number}
                      </span>
                      <span className="rounded border border-white/10 px-2 py-0.5 font-mono text-[9px] text-[#98A0B0] uppercase">
                        Placeholder
                      </span>
                    </div>
                    <h4 className="mt-3 font-display text-lg font-bold text-white">
                      {proj.title}
                    </h4>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#8C95A6]">
                      {proj.shortDescription}
                    </p>
                  </div>
                  <div className="mt-4 flex items-center justify-between border-t border-dashed border-white/10 pt-3 font-mono text-[10px] text-[#6F7889]">
                    <span>{proj.techStack[0]}</span>
                    <span>URL Pending</span>
                  </div>
                </div>
              ))}
        </div>
      </div>
    </section>
  )
}
