'use client'

import { motion, useReducedMotion } from 'framer-motion'
import {
  BellOff,
  CalendarDays,
  ChartArea,
  EyeOff,
  FileDown,
  FileWarning,
  Gauge,
  Gpu,
  History,
  Languages,
  OctagonAlert,
  Tag,
  type LucideIcon,
} from 'lucide-react'
import { AppScreen } from '@/components/ui/AppScreen'
import { Section } from '@/components/ui/Section'
import { useLang } from '@/lib/i18n'

// 1.7: chart beside the events, last 24 hours, seven days, Turkish.
const ICONS = [ChartArea, History, CalendarDays, Languages]
// 1.6: Crashes page, faulting file, named crashes, crash history report.
const PREVIOUS_ICONS = [OctagonAlert, FileWarning, Tag, FileDown]
// 1.5: every GPU, Task Manager GPU load, hidden events, quieter alerts.
const EARLIER_ICONS = [Gpu, Gauge, EyeOff, BellOff]

type Feature = { title: string; description: string }

function FeatureGrid({
  items,
  icons,
  className,
}: {
  items: readonly Feature[]
  icons: readonly LucideIcon[]
  className: string
}) {
  const reduceMotion = useReducedMotion()
  return (
    <ul className={`grid gap-4 sm:grid-cols-2 lg:grid-cols-4 ${className}`}>
      {items.map((item, index) => {
        const Icon = icons[index % icons.length]
        return (
          <motion.li
            key={item.title}
            className="flex h-full flex-col gap-3 rounded-2xl bg-[var(--surface)] p-5 shadow-[var(--shadow-sm)] ring-1 ring-[var(--border)]"
            initial={reduceMotion ? false : { opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.08 * index, duration: 0.4 }}
          >
            <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-[var(--accent-soft)] text-[var(--accent)] ring-1 ring-[var(--accent-ring)]">
              <Icon className="size-5" aria-hidden />
            </span>
            <div>
              <h3 className="font-semibold tracking-tight text-[var(--foreground)]">
                {item.title}
              </h3>
              <p className="mt-1 text-sm leading-relaxed text-[var(--fg-dim)]">
                {item.description}
              </p>
            </div>
          </motion.li>
        )
      })}
    </ul>
  )
}

export function WhatsNew() {
  const reduceMotion = useReducedMotion()
  const { t } = useLang()

  return (
    <Section
      id="whats-new"
      eyebrow={t.whatsNew.eyebrow}
      title={t.whatsNew.title}
      description={t.whatsNew.description}
    >
      <div className="mx-auto max-w-5xl">
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        >
          <AppScreen page="timeline" alt={t.whatsNew.screenAlt} />
        </motion.div>

        <FeatureGrid items={t.whatsNew.items} icons={ICONS} className="mt-8" />

        <p className="font-mono-pulse mt-12 text-center text-xs tracking-[0.2em] text-[var(--accent)] uppercase">
          {t.whatsNew.previousTitle}
        </p>
        <FeatureGrid items={t.whatsNew.previousItems} icons={PREVIOUS_ICONS} className="mt-5" />

        <p className="font-mono-pulse mt-12 text-center text-xs tracking-[0.2em] text-[var(--accent)] uppercase">
          {t.whatsNew.earlierTitle}
        </p>
        <FeatureGrid items={t.whatsNew.earlierItems} icons={EARLIER_ICONS} className="mt-5" />
      </div>
    </Section>
  )
}
