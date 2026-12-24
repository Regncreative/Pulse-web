'use client'

import { Contrast, Minus, Search, Settings, Square, X } from 'lucide-react'
import { PulseLogo } from '@/components/icons/PulseLogo'
import { cn } from '@/lib/cn'
import { useLang } from '@/lib/i18n'
import { PULSE_COLORS } from './shared'

const PAGES = [
  'timeline',
  'crashes',
  'health',
  'history',
  'inventory',
  'reports',
  'diagnostics',
  'assistant',
] as const

export type PulsePage = (typeof PAGES)[number]

/** The frame of the Pulse window: one row with the pages by name. */
export function PulseAppShell({
  active,
  children,
  className,
}: {
  active: PulsePage
  children: React.ReactNode
  className?: string
}) {
  const { t } = useLang()

  return (
    <div
      className={cn(
        'pulse-app flex flex-col overflow-hidden rounded-2xl border border-white/[0.08] text-[#F4F4F5]',
        className,
      )}
      style={{ background: PULSE_COLORS.canvas }}
    >
      <div className="flex h-12 shrink-0 items-center gap-1 px-4">
        <PulseLogo className="mr-2.5" />
        {PAGES.map((page) => (
          <span
            key={page}
            className={cn(
              'rounded-[7px] px-2.5 py-1.5 text-[12px] font-medium whitespace-nowrap',
              page === active ? 'bg-[#26262B] text-white' : 'text-white/65',
            )}
          >
            {t.productDemo.pages[page].title}
          </span>
        ))}
        <span className="ml-auto flex items-center gap-1.5 text-[11px] text-white/60">
          <span className="live-dot size-1.5 rounded-full bg-[#34D399]" />
          {t.assistantDemo.watching}
        </span>
        <span className="ml-3 flex items-center gap-4 text-white/65">
          <Search className="size-3.5" />
          <Contrast className="size-3.5" />
          <Settings className="size-3.5" />
          <Minus className="ml-2 size-3.5" />
          <Square className="size-3" />
          <X className="size-3.5" />
        </span>
      </div>
      <div className="min-h-0 flex-1">{children}</div>
    </div>
  )
}
