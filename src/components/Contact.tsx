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

// 16px on mobile prevents iOS Safari auto-zoom on focus
const field =
  'w-full rounded-xl border bg-transparent px-3.5 py-3 text-[16px] sm:px-4 sm:py-3.5 sm:text-[14.5px] outline-none transition-colors placeholder:text-muted/70 focus:border-accent'

const PERSON_JSON_LD = JSON.stringify({
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: 'Dhanashree Naik',
  jobTitle: 'Product Designer, UI/UX & Frontend Engineer',
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Nagpur',
    addressCountry: 'IN',
  },
})

export default function Contact() {
  const [form, setForm] = useState({ email: '', subject: '', message: '' })
  const [intent, setIntent] = useState<string | null>(null)
  const [status, setStatus] = useState<Status>('idle')
  const [error, setError] = useState('')
  const [focused, setFocused] = useState(false)
  const [hoverSubmit, setHoverSubmit] = useState(false)
  const [copied, setCopied] = useState(false)

  const mode: BotMode =
    status === 'success' ? 'sent' : hoverSubmit ? 'hoverSubmit' : focused ? 'focus' : 'idle'

  const set =
    (k: keyof typeof form) =>
      (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const value = e.target.value
        setForm((f) => ({ ...f, [k]: value }))
        if (k === 'subject' && intent && value !== intent) {
          setIntent(null)
        }
      }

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
        body: JSON.stringify({ ...form, intent: intent ?? undefined }),
      })
      if (res.ok) {
        setStatus('success')
        setHoverSubmit(false)
      } else {
        const data = await res.json().catch(() => null)
        setError(
          data?.errors?.map((x: { message: string }) => x.message).join(', ') ||
          'Something went wrong. Please try again.',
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
    setError('')
    setStatus('idle')
  }

  const socials = [
    {
      label: 'LinkedIn',
      href: contact.linkedin,
      icon: <span className="text-[13px] font-bold">in</span>,
    },
    {
      label: 'GitHub',
      href: contact.github,
      icon: <GitHubIcon width={16} height={16} />,
    },
    {
      label: 'Behance',
      href: contact.behance,
      icon: <span className="text-[13px] font-bold">Bē</span>,
    },
  ]

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="relative scroll-mt-16 px-4 py-16 sm:px-6 sm:py-24 md:px-16 md:py-36"
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: PERSON_JSON_LD }}
      />

      <div className="mx-auto max-w-[1140px]">
        <p className="text-[11px] font-medium tracking-[0.24em] text-muted sm:text-[12px] sm:tracking-[0.28em]">
          06 / CONTACT
        </p>

        <div className="mt-6 grid gap-10 sm:mt-8 lg:grid-cols-12 lg:items-stretch lg:gap-14">
          {/* Left column */}
          <div className="flex min-w-0 flex-col justify-between lg:col-span-5">
            <div>
              <p className="inline-flex max-w-full items-center gap-2 rounded-full border border-line px-3.5 py-1.5 text-[10px] font-medium tracking-[0.14em] sm:gap-2.5 sm:px-4 sm:py-2 sm:text-[10.5px] sm:tracking-[0.16em]">
                <span className="relative flex h-2 w-2 shrink-0" aria-hidden="true">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-70" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
                </span>
                <span className="truncate">{contact.availability}</span>
              </p>

              <h2
                id="contact-heading"
                className="mt-5 font-display text-[clamp(1.9rem,7vw,3.6rem)] font-medium leading-[1.06] tracking-[-0.01em] sm:mt-7 sm:leading-[1.04]"
              >
                Let&rsquo;s build something{' '}
                <em className="italic text-accent">intentional</em> together.
              </h2>

              <div className="mt-8 flex justify-center sm:mt-10 lg:block">
                <DNBot mode={mode} />
              </div>
            </div>

            <div className="mt-8 border-t border-line pt-6 sm:mt-10 sm:pt-8">
              <div className="flex min-w-0 items-center justify-between gap-2.5 rounded-xl border border-line px-3.5 py-2.5 sm:gap-3 sm:px-4 sm:py-3">
                <a
                  href={`mailto:${contact.email}`}
                  itemProp="email"
                  className="min-w-0 truncate text-[13.5px] hover:underline sm:text-[14px]"
                >
                  {contact.email}
                </a>
                <button
                  type="button"
                  onClick={copyEmail}
                  data-cursor="COPY"
                  aria-label="Copy email address"
                  className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-line px-3 py-1.5 text-[11.5px] transition-colors hover:border-accent sm:gap-2 sm:px-3.5 sm:text-[12px]"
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

              <nav
                aria-label="Social profiles"
                className="mt-4 flex flex-wrap gap-2 sm:mt-5 sm:gap-2.5"
              >
                {socials.map((s) => (
                  <motion.a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="me noopener noreferrer"
                    data-cursor="OPEN"
                    whileHover={{ y: -3 }}
                    className="inline-flex items-center gap-2 rounded-full border border-line px-3.5 py-2 text-[12.5px] transition-colors hover:border-accent sm:gap-2.5 sm:px-4 sm:py-2.5 sm:text-[13px]"
                  >
                    {s.icon}
                    {s.label}
                  </motion.a>
                ))}
              </nav>
            </div>
          </div>

          {/* Right column: Formspree terminal */}
          <div className="flex min-w-0 lg:col-span-7">
            <div
              className="flex w-full flex-col rounded-2xl border p-5 sm:rounded-3xl sm:p-6 md:p-9"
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
                    className="grid flex-1 place-items-center py-8 text-center"
                  >
                    <div>
                      <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ type: 'spring', stiffness: 220, damping: 12 }}
                        className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-accent text-[#0E0E11] sm:h-20 sm:w-20"
                        style={{ boxShadow: '0 0 40px var(--accent)' }}
                      >
                        <svg
                          width="30"
                          height="30"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2.4"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          aria-hidden="true"
                        >
                          <path d="m5 12.5 4.5 4.5L19 7.5" />
                        </svg>
                      </motion.div>
                      <h3 className="mt-6 font-display text-[28px] leading-tight sm:mt-7 sm:text-[34px]">
                        Message dispatched
                      </h3>
                      <p className="mx-auto mt-2.5 max-w-[340px] text-[14px] text-muted sm:mt-3 sm:text-[14.5px]">
                        Thank you. I will get back to you soon.
                      </p>
                      <button
                        type="button"
                        onClick={reset}
                        data-cursor="AGAIN"
                        className="mt-7 rounded-full border border-fg px-6 py-2.5 text-[13px] font-medium transition-colors hover:bg-fg hover:text-bg sm:mt-8 sm:py-3"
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
                    className="flex flex-1 flex-col justify-between"
                  >
                    <fieldset>
                      <legend className="text-[10px] font-medium uppercase tracking-[0.22em] text-muted sm:text-[10.5px] sm:tracking-[0.26em]">
                        Quick intent
                      </legend>
                      <div className="mt-2.5 flex flex-wrap gap-1.5 sm:mt-3 sm:gap-2">
                        {contact.intents.map((i) => (
                          <button
                            key={i}
                            type="button"
                            onClick={() => pickIntent(i)}
                            data-cursor="SELECT"
                            aria-pressed={intent === i}
                            className="rounded-full border px-3.5 py-1.5 text-[12px] transition-colors sm:px-4 sm:py-2 sm:text-[12.5px]"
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
                    </fieldset>

                    <div
                      className="mt-6 flex flex-1 flex-col gap-3.5 sm:mt-7 sm:gap-4"
                      onFocus={() => setFocused(true)}
                      onBlur={() => setFocused(false)}
                    >
                      <label className="block">
                        <span className="mb-1.5 block text-[10.5px] uppercase tracking-[0.18em] text-muted sm:text-[11px]">
                          Email
                        </span>
                        <input
                          required
                          type="email"
                          name="email"
                          autoComplete="email"
                          value={form.email}
                          onChange={set('email')}
                          placeholder="you@company.com"
                          className={field}
                          style={{ borderColor: 'var(--line)' }}
                        />
                      </label>

                      <label className="block">
                        <span className="mb-1.5 block text-[10.5px] uppercase tracking-[0.18em] text-muted sm:text-[11px]">
                          Subject
                        </span>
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
                        <span className="mb-1.5 block text-[10.5px] uppercase tracking-[0.18em] text-muted sm:text-[11px]">
                          Message
                        </span>
                        <textarea
                          required
                          name="message"
                          rows={4}
                          value={form.message}
                          onChange={set('message')}
                          onKeyDown={(e) => {
                            if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
                              e.preventDefault()
                              if (e.currentTarget.form?.reportValidity()) submit()
                            }
                          }}
                          placeholder="Share role details, project scope, or a quick hello..."
                          className={`${field} min-h-[120px] flex-1 resize-none sm:min-h-[140px]`}
                          style={{ borderColor: 'var(--line)' }}
                        />
                        <span className="mt-1.5 hidden text-[11px] text-muted/80 sm:block">
                          Tip: press Ctrl/Cmd + Enter to send
                        </span>
                      </label>
                    </div>

                    <div className="mt-6 sm:mt-7">
                      {status === 'error' && (
                        <p
                          role="alert"
                          className="mb-4 rounded-xl border border-[#C0392B]/60 px-3.5 py-2.5 text-[12.5px] text-[#C0392B] sm:mb-5 sm:px-4 sm:py-3 sm:text-[13px]"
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
                          className="flex w-full items-center justify-center gap-3 rounded-full bg-accent px-6 py-3.5 text-[14px] font-semibold tracking-wide text-[#0E0E11] transition-[filter,box-shadow] duration-300 hover:brightness-105 disabled:opacity-80 sm:px-8 sm:py-4"
                          style={{
                            boxShadow:
                              '0 10px 28px color-mix(in srgb, var(--accent) 40%, transparent)',
                          }}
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