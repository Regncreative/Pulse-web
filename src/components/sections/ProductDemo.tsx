'use client'

import { useState } from 'react'
import { AppScreen, type AppPage } from '@/components/ui/AppScreen'
import { Section } from '@/components/ui/Section'
import { useLang } from '@/lib/i18n'
import { cn } from '@/lib/cn'

/** In the order of the app. The Timeline stands above, in What's new. */
const PAGES: AppPage[] = [
  'timeline',
  'crashes',
  'health',
  'history',
  'inventory',
  'reports',
  'diagnostics',
  'assistant',
  'settings',
]

export function ProductDemo() {
  const { t } = useLang()
  const [active, setActive] = useState<AppPage>('health')
  const { title, description } = t.productDemo.pages[active]

  return (
    <Section
      id="demo"
      eyebrow={t.productDemo.eyebrow}
      title={t.productDemo.title}
      description={t.productDemo.description}
    >
      <div className="mb-6 flex flex-wrap justify-center gap-2">
        {PAGES.map((page) => (
          <button
            key={page}
            type="button"
            aria-pressed={active === page}
            onClick={() => setActive(page)}
            className={cn(
              'rounded-full px-4 py-2 text-sm font-medium transition-colors',
              active === page
                ? 'bg-[var(--accent)] text-white shadow-[var(--accent-glow)]'
                : 'border border-[var(--line)] bg-[var(--surface)] text-[var(--fg-dim)] hover:text-[var(--fg)]',
            )}
          >
            {t.productDemo.pages[page].title}
          </button>
        ))}
      </div>

      <p className="mx-auto mb-6 max-w-2xl text-center text-sm text-pretty text-[var(--fg-dim)]">
        {description}
      </p>

      <AppScreen page={active} alt={`Pulse, ${title}`} />
    </Section>
  )
}
