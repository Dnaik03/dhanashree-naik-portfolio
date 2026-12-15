// ============================================================
//  Contact.tsx — "06 / CONTACT"
//  Left: availability, headline, DN-Bot, copy-email + social dock
//  Right: Formspree message terminal aligned with the left column bottom
// ============================================================
import { useState, type FormEvent } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { contact } from '../data/contactData'
import DNBot, { type BotMode } from './DNBot'
import Magnetic from './Magnetic'
import { CopyIcon, GitHubIcon } from './Icons'

type Status = 'idle' | 'sending' | 'success' | 'error'

const field =
  'w-full rounded-xl border bg-transparent px-4 py-3.5 text-[14.5px] outline-none transition-colors placeholder:text-muted/70 focus:border-accent'

export default function Contact() {
  const [form, setForm] = useState({ email: '', subject: '', message: '' })
  const [intent, setIntent] = useState<string | null>(null)
  const [status, setStatus] = useState<Status>('idle')
  const [error, setError] = useState('')
  const [focused, setFocused] = useState(false)
  const [hoverSubmit, setHoverSubmit] = useState(false)
  const [copied, setCopied] = useState(false)

  const mode: BotMode = status === 'success' ? 'sent' : hoverSubmit ? 'hoverSubmit' : focused ? 'focus' : 'idle'
  const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm((f) => ({ ...f, [k]: e.target.value }))

  const pickIntent = (i: string) => {
    setIntent(i)
    setForm((f) => ({ ...f, subject: i }))
  }

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(contact.email)
    } catch {
      const t = document.createElement('textarea')
      t.value = contact.email
      document.body.appendChild(t)
      t.select()
      document.execCommand('copy')
      t.remove()
    }
    setCopied(true)
    window.setTimeout(() => setCopied(false), 1800)
  }

  const submit = async (e?: FormEvent) => {
    e?.preventDefault()
    if (status === 'sending') return
    setStatus('sending')
    setError('')
    try {
      const res = await fetch(contact.formspreeUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(form),
      })
      if (res.ok) {
        setStatus('success')
        setHoverSubmit(false)
      } else {
        const data = await res.json().catch(() => null)
        setError(
          data?.errors?.map((x: { message: string }) => x.message).join(', ') ||
          'Something went wrong. Please try again.'
        )
        setStatus('error')
      }
    } catch {
      setError('Network error. Please check your connection and try again.')
      setStatus('error')
    }
  }

  const reset = () => {
    setForm({ email: '', subject: '', message: '' })
    setIntent(null)
    setStatus('idle')
  }

  const socials = [
    { label: 'LinkedIn', href: contact.linkedin, icon: <span className="text-[13px] font-bold">in</span> },
    { label: 'GitHub', href: contact.github, icon: <GitHubIcon width={16} height={16} /> },
    { label: 'Behance', href: contact.behance, icon: <span className="text-[13px] font-bold">Bē</span> },
  ]

  return (
    <section id="contact" className="relative scroll-mt-16 px-6 py-28 md:px-16 md:py-36">
      <div className="mx-auto max-w-[1140px]">
        <p className="text-[12px] font-medium tracking-[0.28em] text-muted">06 / CONTACT</p>

        {/* items-stretch ensures left and right columns match total height */}
        <div className="mt-8 grid gap-14 lg:grid-cols-12 lg:items-stretch">
          {/* ---------- Left: companion + channels ---------- */}
          <div className="flex flex-col justify-between lg:col-span-5">
            <div>
              <p className="inline-flex items-center gap-2.5 rounded-full border border-line px-4 py-2 text-[10.5px] font-medium tracking-[0.16em]">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-70" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
                </span>
                {contact.availability}
              </p>
              <h2 className="mt-7 font-display text-[clamp(2.2rem,4.2vw,3.6rem)] font-medium leading-[1.04] tracking-[-0.01em]">
                Let&rsquo;s build something <em className="italic text-accent">intentional</em> together.
              </h2>

              <div className="mt-10">
                <DNBot mode={mode} />
              </div>
            </div>

            {/* Direct channels anchored to bottom of left column */}
            <div className="mt-10 border-t border-line pt-8">
              <div className="flex items-center justify-between gap-3 rounded-xl border border-line px-4 py-3">
                <span className="truncate text-[14px]">{contact.email}</span>
                <button
                  type="button"
                  onClick={copyEmail}
                  data-cursor="COPY"
                  className="inline-flex shrink-0 items-center gap-2 rounded-full border border-line px-3.5 py-1.5 text-[12px] transition-colors hover:border-accent"
                >
                  {copied ? (
                    'Copied ✓'
                  ) : (
                    <>
                      <CopyIcon width={14} height={14} /> Copy
                    </>
                  )}
                </button>
              </div>
              <div className="mt-5 flex flex-wrap gap-2.5">
                {socials.map((s) => (
                  <motion.a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-cursor="OPEN"
                    whileHover={{ y: -3 }}
                    className="inline-flex items-center gap-2.5 rounded-full border border-line px-4 py-2.5 text-[13px] transition-colors hover:border-accent"
                  >
                    {s.icon}
                    {s.label}
                  </motion.a>
                ))}
              </div>
            </div>
          </div>

          {/* ---------- Right: message terminal (stretches to line up with social buttons) ---------- */}
          <div className="flex lg:col-span-7">
            <div
              className="flex w-full flex-col rounded-3xl border p-6 md:p-9"
              style={{
                background: 'var(--nav-track)',
                borderColor: 'var(--nav-track-border)',
                boxShadow: 'var(--nav-track-shadow)',
              }}
            >
              <AnimatePresence mode="wait">
                {status === 'success' ? (
                  <motion.div
                    key="ok"
                    initial={{ opacity: 0, scale: 0.96 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    className="grid flex-1 place-items-center text-center"
                  >
                    <div>
                      <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ type: 'spring', stiffness: 220, damping: 12 }}
                        className="mx-auto grid h-20 w-20 place-items-center rounded-full bg-accent text-[#0E0E11]"
                        style={{ boxShadow: '0 0 40px var(--accent)' }}
                      >
                        <svg
                          width="34"
                          height="34"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2.4"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <path d="m5 12.5 4.5 4.5L19 7.5" />
                        </svg>
                      </motion.div>
                      <h3 className="mt-7 font-display text-[34px] leading-tight">✨ Message dispatched ✨</h3>
                      <p className="mx-auto mt-3 max-w-[340px] text-[14.5px] text-muted">
                        Thank you!! I will get back to you soon.
                      </p>
                      <button
                        type="button"
                        onClick={reset}
                        data-cursor="AGAIN"
                        className="mt-8 rounded-full border border-fg px-6 py-3 text-[13px] font-medium transition-colors hover:bg-fg hover:text-bg"
                      >
                        Send Another Message
                      </button>
                    </div>
                  </motion.div>
                ) : (
                  <motion.form
                    key="form"
                    onSubmit={submit}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    noValidate={false}
                    className="flex flex-1 flex-col justify-between"
                  >
                    <div>
                      <p className="text-[10.5px] font-medium uppercase tracking-[0.26em] text-muted">Quick intent</p>
                      <div className="mt-3 flex flex-wrap gap-2">
                        {contact.intents.map((i) => (
                          <button
                            key={i}
                            type="button"
                            onClick={() => pickIntent(i)}
                            data-cursor="SELECT"
                            aria-pressed={intent === i}
                            className="rounded-full border px-4 py-2 text-[12.5px] transition-colors"
                            style={
                              intent === i
                                ? {
                                  background: 'var(--nav-active)',
                                  color: 'var(--nav-active-text)',
                                  boxShadow: 'var(--nav-active-shadow)',
                                  borderColor: 'transparent',
                                }
                                : { borderColor: 'var(--line)' }
                            }
                          >
                            {i}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* flex-1 inputs + expanding textarea so the form fills the full card height cleanly */}
                    <div
                      className="mt-7 flex flex-1 flex-col gap-4"
                      onFocus={() => setFocused(true)}
                      onBlur={() => setFocused(false)}
                    >
                      <label className="block">
                        <span className="mb-1.5 block text-[11px] uppercase tracking-[0.18em] text-muted">Email</span>
                        <input
                          required
                          type="email"
                          name="email"
                          value={form.email}
                          onChange={set('email')}
                          placeholder="you@company.com"
                          className={field}
                          style={{ borderColor: 'var(--line)' }}
                        />
                      </label>
                      <label className="block">
                        <span className="mb-1.5 block text-[11px] uppercase tracking-[0.18em] text-muted">Subject</span>
                        <input
                          required
                          type="text"
                          name="subject"
                          value={form.subject}
                          onChange={set('subject')}
                          placeholder="What are we building or hiring for?"
                          className={field}
                          style={{ borderColor: 'var(--line)' }}
                        />
                      </label>
                      <label className="flex flex-1 flex-col">
                        <span className="mb-1.5 block text-[11px] uppercase tracking-[0.18em] text-muted">Message</span>
                        <textarea
                          required
                          name="message"
                          rows={5}
                          value={form.message}
                          onChange={set('message')}
                          onKeyDown={(e) => {
                            if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
                              e.preventDefault()
                              if (e.currentTarget.form?.reportValidity()) submit()
                            }
                          }}
                          placeholder="Share role details, project scope, or a quick hello..."
                          className={`${field} min-h-[140px] flex-1 resize-none`}
                          style={{ borderColor: 'var(--line)' }}
                        />
                        <span className="mt-1.5 block text-[11px] text-muted/80">Tip: press Ctrl/Cmd + Enter to send</span>
                      </label>
                    </div>

                    <div className="mt-7">
                      {status === 'error' && (
                        <p
                          role="alert"
                          className="mb-5 rounded-xl border border-[#C0392B]/60 px-4 py-3 text-[13px] text-[#C0392B]"
                        >
                          {error}
                        </p>
                      )}

                      <Magnetic className="block w-full" strength={0.08}>
                        <button
                          type="submit"
                          disabled={status === 'sending'}
                          onPointerEnter={() => setHoverSubmit(true)}
                          onPointerLeave={() => setHoverSubmit(false)}
                          onFocus={() => setHoverSubmit(true)}
                          onBlur={() => setHoverSubmit(false)}
                          data-cursor="SEND"
                          className="flex w-full items-center justify-center gap-3 rounded-full bg-accent px-8 py-4 text-[14px] font-semibold tracking-wide text-[#0E0E11] transition-[filter,box-shadow] duration-300 hover:brightness-105 disabled:opacity-80"
                          style={{ boxShadow: '0 10px 28px color-mix(in srgb, var(--accent) 40%, transparent)' }}
                        >
                          {status === 'sending' ? (
                            <>
                              <span className="h-4 w-4 animate-spin rounded-full border-2 border-[#0E0E11]/30 border-t-[#0E0E11]" />
                              Dispatching...
                            </>
                          ) : (
                            'Send Message ↗'
                          )}
                        </button>
                      </Magnetic>
                    </div>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}