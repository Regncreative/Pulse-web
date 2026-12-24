'use client'

import { Fragment, useEffect, useState } from 'react'
import Link from 'next/link'
import { ArrowLeft, Check, Link2, Shield } from 'lucide-react'
import { motion, useReducedMotion } from 'framer-motion'
import { PulseLogo } from '@/components/icons/PulseLogo'
import { Footer } from '@/components/sections/Footer'
import { Container } from '@/components/ui/Container'
import { LanguageSwitch } from '@/components/ui/LanguageSwitch'
import { PRIVACY, PRIVACY_META } from '@/lib/privacy'
import { SITE } from '@/lib/constants'
import { useLang, type Lang } from '@/lib/i18n'
import { cn } from '@/lib/cn'

/** The same in both languages. */
const SECTION_IDS = PRIVACY.en.sections.map((section) => section.id)

const formatDate = (iso: string, lang: Lang) =>
  new Intl.DateTimeFormat(lang === 'tr' ? 'tr-TR' : 'en-US', {
    dateStyle: 'long',
    timeZone: 'UTC',
  }).format(new Date(iso))

export function PrivacyPolicy() {
  const reduceMotion = useReducedMotion()
  const { lang, t } = useLang()
  const words = t.privacyPage
  const policy = PRIVACY[lang]
  const [activeId, setActiveId] = useState(SECTION_IDS[0])
  const [copiedId, setCopiedId] = useState<string | null>(null)

  useEffect(() => {
    const nodes = SECTION_IDS.map((id) => document.getElementById(id)).filter(
      (node): node is HTMLElement => Boolean(node),
    )

    if (nodes.length === 0) return

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)

        if (visible[0]?.target.id) {
          setActiveId(visible[0].target.id)
        }
      },
      {
        rootMargin: '-20% 0px -55% 0px',
        threshold: [0.15, 0.35, 0.55],
      },
    )

    nodes.forEach((node) => observer.observe(node))
    return () => observer.disconnect()
  }, [])

  async function copySectionLink(id: string) {
    const url = `${PRIVACY_META.canonical}#${id}`
    try {
      await navigator.clipboard.writeText(url)
      setCopiedId(id)
      window.setTimeout(() => setCopiedId((current) => (current === id ? null : current)), 1600)
    } catch {
      // Clipboard can fail in restricted contexts; ignore silently.
    }
  }

  return (
    <div className="privacy-theme min-h-full bg-[var(--bg)] text-[var(--fg)]">
      <a
        href="#privacy-content"
        className="sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:z-[60] focus:rounded-lg focus:bg-[var(--accent)] focus:px-3 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
      >
        {words.skip}
      </a>

      <header className="sticky top-0 z-50 border-b border-[var(--line)] bg-[var(--bg-elevated)]/75 backdrop-blur-xl">
        <Container className="flex h-16 items-center justify-between gap-4">
          <Link href="/" className="flex items-center gap-2.5" aria-label={t.nav.home}>
            <PulseLogo />
            <span className="text-[15px] font-semibold tracking-tight">{SITE.name}</span>
          </Link>
          <div className="flex items-center gap-1 sm:gap-2">
            <Link
              href="/"
              aria-label={words.back}
              className="inline-flex items-center gap-2 rounded-xl px-3 py-2 text-sm font-medium text-[var(--fg-dim)] transition-colors hover:bg-white/[0.04] hover:text-[var(--fg)]"
            >
              <ArrowLeft className="size-4" aria-hidden />
              <span className="hidden sm:inline">{words.back}</span>
            </Link>
            <LanguageSwitch />
          </div>
        </Container>
      </header>

      <section className="relative isolate overflow-hidden border-b border-[var(--line)] pt-14 pb-16 sm:pt-20 sm:pb-24">
        <div aria-hidden className="privacy-wash absolute inset-0 -z-20" />
        <div aria-hidden className="privacy-grid absolute inset-0 -z-10" />

        <Container className="relative max-w-5xl">
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="mx-auto max-w-3xl text-center"
          >
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[var(--line)] bg-white/[0.03] px-3 py-1.5 text-[12px] font-medium text-[var(--fg-dim)] backdrop-blur-md">
              <Shield className="size-3.5 text-[var(--accent)]" aria-hidden />
              {words.legal} · {SITE.name}
            </div>
            <h1 className="text-[clamp(2.75rem,7vw,4.5rem)] font-semibold tracking-tight text-balance text-[var(--fg)]">
              {policy.title}
            </h1>
            <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-pretty text-[var(--fg-dim)] sm:text-lg">
              {policy.subtitle}
            </p>
            <p className="font-mono-pulse mt-6 text-[12px] tracking-wide text-[var(--accent)] uppercase">
              {words.updated} · {formatDate(PRIVACY_META.lastUpdatedIso, lang)}
            </p>
          </motion.div>
        </Container>
      </section>

      <Container className="relative py-12 sm:py-16 lg:py-20">
        <div className="grid gap-10 lg:grid-cols-[240px_minmax(0,1fr)] lg:gap-14">
          <aside className="lg:sticky lg:top-24 lg:self-start">
            <nav
              aria-label={words.contents}
              className="rounded-2xl border border-[var(--line)] bg-[var(--surface)]/70 p-4 shadow-[var(--shadow-md)] backdrop-blur-xl"
            >
              <p className="font-mono-pulse mb-3 px-2 text-[10px] tracking-[0.16em] text-[var(--fg-dim)] uppercase">
                {words.onThisPage}
              </p>
              <ol className="max-h-[min(70vh,560px)] space-y-0.5 overflow-y-auto pr-1">
                {policy.sections.map((section, index) => {
                  const active = activeId === section.id
                  return (
                    <li key={section.id}>
                      <a
                        href={`#${section.id}`}
                        className={cn(
                          'flex items-start gap-2.5 rounded-xl px-2.5 py-2 text-[13px] leading-snug transition-colors',
                          active
                            ? 'bg-[var(--accent-dim)] font-semibold text-[var(--accent)]'
                            : 'text-[var(--fg-dim)] hover:bg-white/[0.03] hover:text-[var(--fg)]',
                        )}
                        aria-current={active ? 'true' : undefined}
                      >
                        <span
                          className={cn(
                            'font-mono-pulse mt-0.5 text-[10px]',
                            active ? 'text-[var(--accent)]' : 'text-white/25',
                          )}
                        >
                          {String(index + 1).padStart(2, '0')}
                        </span>
                        <span>{section.title}</span>
                      </a>
                    </li>
                  )
                })}
              </ol>
            </nav>
          </aside>

          <div id="privacy-content" className="min-w-0 space-y-5">
            {policy.sections.map((section, index) => (
              <motion.article
                key={section.id}
                id={section.id}
                initial={reduceMotion ? false : { opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.45, delay: Math.min(index, 4) * 0.03 }}
                className="scroll-mt-28 rounded-3xl border border-[var(--line)] bg-[var(--surface)]/75 p-6 shadow-[var(--shadow-md)] backdrop-blur-xl sm:p-8"
              >
                <div className="mb-5 flex items-start justify-between gap-3">
                  <h2 className="text-2xl font-semibold tracking-tight text-balance text-[var(--fg)] sm:text-[1.7rem]">
                    {section.title}
                  </h2>
                  <button
                    type="button"
                    onClick={() => copySectionLink(section.id)}
                    className="inline-flex size-9 shrink-0 items-center justify-center rounded-xl border border-[var(--line)] bg-white/[0.03] text-[var(--fg-dim)] transition-colors hover:border-[var(--accent)]/40 hover:text-[var(--accent)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
                    aria-label={
                      copiedId === section.id
                        ? `${words.copiedLink} ${section.title}`
                        : `${words.copyLink} ${section.title}`
                    }
                  >
                    {copiedId === section.id ? (
                      <Check className="size-4 text-[var(--ok)]" aria-hidden />
                    ) : (
                      <Link2 className="size-4" aria-hidden />
                    )}
                  </button>
                </div>

                <div className="space-y-4">
                  {section.blocks.map((block, blockIndex) => {
                    if (block.type === 'p') {
                      return (
                        <p
                          key={`${section.id}-p-${blockIndex}`}
                          className="text-[15px] leading-[1.75] text-pretty text-[var(--fg-dim)] sm:text-base"
                        >
                          {block.text}
                        </p>
                      )
                    }

                    return (
                      <ul
                        key={`${section.id}-ul-${blockIndex}`}
                        className="grid gap-2 sm:grid-cols-2"
                      >
                        {block.items.map((item) => (
                          <li
                            key={item}
                            className="flex items-start gap-2.5 rounded-2xl border border-[var(--line)] bg-white/[0.02] px-3.5 py-3 text-[14px] leading-snug text-[var(--fg)]/90"
                          >
                            <span
                              className="mt-1.5 size-1.5 shrink-0 rounded-full bg-[var(--accent)]"
                              aria-hidden
                            />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    )
                  })}

                  {section.id === 'contact' ? (
                    <dl className="mt-2 grid gap-3 sm:grid-cols-2">
                      <div className="rounded-2xl border border-[var(--line)] bg-white/[0.02] p-4">
                        <dt className="font-mono-pulse text-[10px] tracking-[0.14em] text-[var(--fg-dim)] uppercase">
                          {words.website}
                        </dt>
                        <dd className="mt-2 [overflow-wrap:anywhere]">
                          <a
                            href={PRIVACY_META.contactWebsite}
                            className="text-[15px] font-medium text-[var(--accent)] underline-offset-4 hover:underline"
                          >
                            {/* On a phone the address breaks before a dot. */}
                            {PRIVACY_META.contactWebsite.split('.').map((part, index) => (
                              <Fragment key={part}>
                                {index > 0 ? <wbr /> : null}
                                {index > 0 ? `.${part}` : part}
                              </Fragment>
                            ))}
                          </a>
                        </dd>
                      </div>
                      <div className="rounded-2xl border border-[var(--line)] bg-white/[0.02] p-4">
                        <dt className="font-mono-pulse text-[10px] tracking-[0.14em] text-[var(--fg-dim)] uppercase">
                          {words.email}
                        </dt>
                        <dd className="mt-2 [overflow-wrap:anywhere]">
                          <a
                            href={`mailto:${PRIVACY_META.contactEmail}`}
                            className="text-[15px] font-medium text-[var(--accent)] underline-offset-4 hover:underline"
                          >
                            {PRIVACY_META.contactEmail}
                          </a>
                        </dd>
                      </div>
                    </dl>
                  ) : null}
                </div>
              </motion.article>
            ))}

            <p className="px-1 pt-2 text-sm text-[var(--fg-dim)]">
              © {new Date().getFullYear()} {SITE.author}. {words.closing}
            </p>
          </div>
        </div>
      </Container>

      <Footer />
    </div>
  )
}
