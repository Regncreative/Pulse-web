'use client'

import { motion, useReducedMotion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { Container } from '@/components/ui/Container'
import { PulseShields } from '@/components/ui/Shield'
import { PulseLogo } from '@/components/icons/PulseLogo'
import { GitHubIcon } from '@/components/icons/GitHubIcon'
import { MicrosoftStoreBadge } from '@/components/MicrosoftStoreBadge'
import { TrendingBadges } from '@/components/TrendingBadges'
import { AiDemo } from '@/components/demo/AiDemo'
import { SITE } from '@/lib/constants'
import { useLang } from '@/lib/i18n'

type HeroProps = {
  version: string
}

export function Hero({ version }: HeroProps) {
  const reduceMotion = useReducedMotion()
  const { t } = useLang()

  return (
    <section className="relative isolate overflow-hidden pt-10 pb-16 sm:pt-14 sm:pb-24">
      <div aria-hidden className="pulse-wash absolute inset-0 -z-20" />
      <div aria-hidden className="pulse-grid absolute inset-0 -z-10" />

      <Container>
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto mb-12 max-w-3xl text-center"
        >
          <TrendingBadges className="mb-6" />

          <a
            href="#whats-new"
            className="mb-6 inline-flex items-center gap-2 rounded-full border border-[var(--line)] bg-[#08080A] py-1 pr-3 pl-1 text-[13px] font-medium text-white shadow-[var(--shadow-sm)] transition hover:brightness-125"
          >
            <span className="rounded-full bg-[#C8F04A] px-2 py-0.5 text-[11px] font-semibold text-[#08080A]">
              v{version}
            </span>
            {t.hero.whatsNew}
            <ArrowRight className="size-3.5 text-white/60" aria-hidden />
          </a>

          <div className="mb-7 flex items-center justify-center gap-4">
            <PulseLogo size={56} />
            <div className="text-left">
              {/* Without lang, a Turkish page writes CREATİVE. */}
              <p
                lang="en"
                className="font-mono-pulse text-[11px] tracking-[0.18em] text-[var(--accent)] uppercase"
              >
                {SITE.author}
              </p>
              <p className="mt-0.5 text-sm text-[var(--fg-dim)]">{t.hero.kicker}</p>
            </div>
          </div>

          <h1 className="text-[clamp(3rem,8vw,5rem)] leading-[0.94] font-semibold tracking-tight text-balance text-[var(--fg)]">
            {SITE.name}
          </h1>
          <p className="mt-3 text-xl font-medium tracking-tight text-[var(--accent)] sm:text-2xl">
            {t.hero.slogan}
          </p>
          <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-pretty text-[var(--fg-dim)] sm:text-lg">
            {t.hero.tagline}
          </p>

          <PulseShields version={version} className="mt-6" />

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Button size="lg" href={SITE.github} external aria-label={t.hero.primaryBtn}>
              <GitHubIcon className="size-4" aria-hidden />
              {t.hero.primaryBtn}
            </Button>
            <MicrosoftStoreBadge size="large" />
          </div>

          <p className="mt-5 text-sm text-[var(--fg-dim)]">{t.hero.promise}</p>
        </motion.div>

        <div className="relative">
          <AiDemo />
        </div>
      </Container>
    </section>
  )
}
