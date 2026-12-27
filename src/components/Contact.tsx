import { type FormEvent, useState } from 'react'
import { motion } from 'framer-motion'
import {
  ArrowUpRight,
  CheckCircle2,
  Mail,
  Send,
  Terminal,
} from 'lucide-react'
import { GithubIcon, InstagramIcon, LinkedinIcon } from './BrandIcons'
import { isConfiguredLink, siteConfig } from '../data/siteConfig'
import { MagneticButton } from './MagneticButton'
import { SectionHeader } from './SectionHeader'

interface FormState {
  name: string
  email: string
  topic: string
  message: string
}

interface FormErrors {
  name?: string
  email?: string
  message?: string
}

const socialItems = [
  {
    key: 'email' as const,
    label: 'Email',
    handle: 'Direct Inquiry',
    icon: Mail,
    accent: '#B6FF00',
  },
  {
    key: 'github' as const,
    label: 'GitHub',
    handle: 'Source & Labs',
    icon: GithubIcon,
    accent: '#00E5FF',
  },
  {
    key: 'linkedin' as const,
    label: 'LinkedIn',
    handle: 'Professional Profile',
    icon: LinkedinIcon,
    accent: '#B6FF00',
  },
  {
    key: 'instagram' as const,
    label: 'Instagram',
    handle: 'Visual Feed',
    icon: InstagramIcon,
    accent: '#00E5FF',
  },
]

export function Contact() {
  const [form, setForm] = useState<FormState>({
    name: '',
    email: '',
    topic: 'Collaboration',
    message: '',
  })
  const [errors, setErrors] = useState<FormErrors>({})
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle')
  const [statusMessage, setStatusMessage] = useState('')
  const [linkNotice, setLinkNotice] = useState('')

  const validate = (): FormErrors => {
    const next: FormErrors = {}
    if (!form.name.trim() || form.name.trim().length < 2) {
      next.name = 'Please enter your name (at least 2 characters).'
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = 'Please provide a valid email address.'
    }
    if (!form.message.trim() || form.message.trim().length < 12) {
      next.message = 'Please write a short message (at least 12 characters).'
    }
    return next
  }

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    const nextErrors = validate()
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length > 0) return

    setStatus('sending')
    setStatusMessage('')

    const endpoint = siteConfig.contactFormEndpoint.trim()
    if (endpoint) {
      try {
        const res = await fetch(endpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify(form),
        })
        if (!res.ok) throw new Error('Transmission failed.')
        setStatus('sent')
        setStatusMessage('Message transmitted successfully. Thanks for reaching out!')
        setForm({ name: '', email: '', topic: 'Collaboration', message: '' })
      } catch {
        setStatus('error')
        setStatusMessage('Could not reach the configured form endpoint. Please try again later.')
      }
    } else {
      // Safe frontend-only simulation until a real endpoint is provided
      await new Promise((r) => setTimeout(r, 700))
      setStatus('sent')
      setStatusMessage(
        'Validation passed! Connect siteConfig.contactFormEndpoint (e.g., Formspree or Flask API) to deliver messages live.',
      )
      setForm({ name: '', email: '', topic: 'Collaboration', message: '' })
    }
  }

  const handleSocialClick = (key: keyof typeof siteConfig.links, label: string) => {
    const val = siteConfig.links[key]
    if (isConfiguredLink(val)) {
      const target = key === 'email' && !val.startsWith('mailto:') ? `mailto:${val}` : val
      window.open(target, key === 'email' ? '_self' : '_blank', 'noopener,noreferrer')
    } else {
      setLinkNotice(`${label} link is a placeholder. Add your real URL in src/data/siteConfig.ts.`)
    }
  }

  return (
    <section
      id="contact"
      className="relative overflow-hidden border-t border-white/[0.06] bg-[#040507] py-24 sm:py-32"
    >
      {/* Ambient lighting */}
      <div className="bg-cyber-grid mask-radial-fade pointer-events-none absolute inset-0 opacity-45" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-[-10%] left-1/2 h-[420px] w-[720px] -translate-x-1/2 rounded-full bg-[#B6FF00]/[0.06] blur-[150px]"
      />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start lg:gap-12">
          {/* Left column: headline + socials */}
          <div className="lg:col-span-5">
            <SectionHeader
              index="08"
              eyebrow="Establish Uplink"
              title="LET'S BUILD SOMETHING"
              highlight="EXTRAORDINARY."
              accent="lime"
              description="Whether it's a software idea, cybersecurity discussion, study collaboration, or project feedback — reach out through any channel below."
            />

            <div className="mt-10 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-1">
              {socialItems.map((item) => {
                const Icon = item.icon
                const configured = isConfiguredLink(siteConfig.links[item.key])
                return (
                  <button
                    key={item.key}
                    type="button"
                    onClick={() => handleSocialClick(item.key, item.label)}
                    data-cursor-label="OPEN"
                    className="group flex items-center justify-between rounded-2xl border border-white/[0.09] bg-[#0A0C12] px-5 py-4 text-left transition hover:border-white/25 hover:bg-[#0F121A]"
                  >
                    <div className="flex items-center gap-3.5">
                      <span
                        className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03]"
                        style={{ color: item.accent }}
                      >
                        <Icon className="h-4.5 w-4.5" />
                      </span>
                      <div>
                        <p className="font-display text-base font-semibold text-white">
                          {item.label}
                        </p>
                        <p className="font-mono text-[10px] tracking-[0.14em] text-[#7A8496] uppercase">
                          {configured ? 'Connected' : `${item.handle} · Placeholder`}
                        </p>
                      </div>
                    </div>
                    <ArrowUpRight className="h-4 w-4 text-[#606878] transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#B6FF00]" />
                  </button>
                )
              })}
            </div>

            {linkNotice && (
              <p className="mt-3 rounded-lg border border-[#00E5FF]/25 bg-[#00E5FF]/[0.06] px-3.5 py-2 font-mono text-[11px] text-[#7DEDFF]">
                {linkNotice}
              </p>
            )}
          </div>

          {/* Right column: validated interactive contact form */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.65 }}
            className="lg:col-span-7"
          >
            <form
              onSubmit={handleSubmit}
              noValidate
              className="glass-panel-strong relative overflow-hidden rounded-3xl border border-white/12 p-6 sm:p-9"
            >
              <span className="pointer-events-none absolute top-0 left-0 h-3 w-3 border-t-2 border-l-2 border-[#B6FF00]" />
              <span className="pointer-events-none absolute right-0 bottom-0 h-3 w-3 border-r-2 border-b-2 border-[#00E5FF]" />

              <div className="mb-7 flex items-center justify-between border-b border-white/[0.08] pb-4">
                <div className="flex items-center gap-2 font-mono text-xs tracking-[0.18em] text-[#B6FF00] uppercase">
                  <Terminal className="h-4 w-4" />
                  <span>transmit_message.form</span>
                </div>
                <span className="font-mono text-[10px] tracking-[0.16em] text-[#606878] uppercase">
                  TLS-Ready Spec
                </span>
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-2 block font-mono text-[10px] tracking-[0.2em] text-[#98A0B0] uppercase"
                  >
                    Name *
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={form.name}
                    onChange={(e) => {
                      setForm((f) => ({ ...f, name: e.target.value }))
                      if (errors.name) setErrors((err) => ({ ...err, name: undefined }))
                    }}
                    placeholder="Your name"
                    className={`w-full rounded-xl border bg-[#050609] px-4 py-3 text-sm text-white placeholder-[#4C5566] transition focus:outline-none ${
                      errors.name
                        ? 'border-[#FF6B6B]/70 focus:border-[#FF6B6B]'
                        : 'border-white/10 focus:border-[#B6FF00]/65'
                    }`}
                  />
                  {errors.name && (
                    <p className="mt-1.5 font-mono text-[11px] text-[#FF6B6B]">{errors.name}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-2 block font-mono text-[10px] tracking-[0.2em] text-[#98A0B0] uppercase"
                  >
                    Email *
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    value={form.email}
                    onChange={(e) => {
                      setForm((f) => ({ ...f, email: e.target.value }))
                      if (errors.email) setErrors((err) => ({ ...err, email: undefined }))
                    }}
                    placeholder="you@domain.com"
                    className={`w-full rounded-xl border bg-[#050609] px-4 py-3 text-sm text-white placeholder-[#4C5566] transition focus:outline-none ${
                      errors.email
                        ? 'border-[#FF6B6B]/70 focus:border-[#FF6B6B]'
                        : 'border-white/10 focus:border-[#B6FF00]/65'
                    }`}
                  />
                  {errors.email && (
                    <p className="mt-1.5 font-mono text-[11px] text-[#FF6B6B]">{errors.email}</p>
                  )}
                </div>
              </div>

              <div className="mt-5">
                <label
                  htmlFor="contact-topic"
                  className="mb-2 block font-mono text-[10px] tracking-[0.2em] text-[#98A0B0] uppercase"
                >
                  Subject
                </label>
                <select
                  id="contact-topic"
                  value={form.topic}
                  onChange={(e) => setForm((f) => ({ ...f, topic: e.target.value }))}
                  className="w-full rounded-xl border border-white/10 bg-[#050609] px-4 py-3 text-sm text-white transition focus:border-[#00E5FF]/65 focus:outline-none"
                >
                  <option value="Collaboration">Project Collaboration</option>
                  <option value="Cybersecurity">Cybersecurity / Security Lab</option>
                  <option value="Opportunity">Internship / Engineering Opportunity</option>
                  <option value="General">General Inquiry</option>
                </select>
              </div>

              <div className="mt-5">
                <div className="mb-2 flex items-center justify-between">
                  <label
                    htmlFor="contact-message"
                    className="font-mono text-[10px] tracking-[0.2em] text-[#98A0B0] uppercase"
                  >
                    Message *
                  </label>
                  <span className="font-mono text-[10px] text-[#606878]">
                    {form.message.length} / 1200
                  </span>
                </div>
                <textarea
                  id="contact-message"
                  rows={5}
                  maxLength={1200}
                  value={form.message}
                  onChange={(e) => {
                    setForm((f) => ({ ...f, message: e.target.value }))
                    if (errors.message) setErrors((err) => ({ ...err, message: undefined }))
                  }}
                  placeholder="Tell me about what you're building or exploring..."
                  className={`w-full resize-none rounded-xl border bg-[#050609] px-4 py-3 text-sm text-white placeholder-[#4C5566] transition focus:outline-none ${
                    errors.message
                      ? 'border-[#FF6B6B]/70 focus:border-[#FF6B6B]'
                      : 'border-white/10 focus:border-[#B6FF00]/65'
                  }`}
                />
                {errors.message && (
                  <p className="mt-1.5 font-mono text-[11px] text-[#FF6B6B]">{errors.message}</p>
                )}
              </div>

              <div className="mt-7 flex flex-wrap items-center justify-between gap-4">
                <MagneticButton
                  type="submit"
                  disabled={status === 'sending'}
                  cursorLabel="SEND"
                  className="inline-flex items-center gap-2.5 rounded-full bg-[#B6FF00] px-7 py-3.5 font-mono text-xs font-bold tracking-[0.18em] text-[#050505] uppercase shadow-[0_0_28px_-8px_rgba(182,255,0,0.6)] transition hover:bg-[#c8ff3d] disabled:opacity-60"
                >
                  <Send className="h-3.5 w-3.5" />
                  <span>{status === 'sending' ? 'Transmitting...' : 'Send Message'}</span>
                </MagneticButton>

                <span className="font-mono text-[10px] tracking-[0.14em] text-[#606878]">
                  * Client-side validated
                </span>
              </div>

              {status === 'sent' && (
                <div className="mt-5 flex items-start gap-2.5 rounded-xl border border-[#B6FF00]/30 bg-[#B6FF00]/[0.07] p-4 font-mono text-xs text-[#DBFF7F]">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
                  <span>{statusMessage}</span>
                </div>
              )}

              {status === 'error' && (
                <p className="mt-5 rounded-xl border border-[#FF6B6B]/30 bg-[#FF6B6B]/10 p-4 font-mono text-xs text-[#FF8C8C]">
                  {statusMessage}
                </p>
              )}
            </form>
          </motion.div>
        </div>

        {/* Final Terminal Closing Transmission */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.65 }}
          className="mt-20 rounded-2xl border border-white/[0.08] bg-[#07090D] px-6 py-6 sm:px-8 sm:py-7"
        >
          <p className="font-mono text-xs text-[#98A0B0] sm:text-sm">
            <span className="text-[#B6FF00]">anonmint@core:~$</span> echo &quot;closing_note&quot;
          </p>
          <p className="mt-2 font-display text-xl font-bold tracking-tight text-white sm:text-3xl">
            Stay Curious. Keep Building.{' '}
            <span className="text-[#B6FF00]">Never Stop Exploring.</span>
          </p>
        </motion.div>
      </div>
    </section>
  )
}
