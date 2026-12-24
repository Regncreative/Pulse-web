'use client'

import Image from 'next/image'
import { useLang } from '@/lib/i18n'
import assistant from '../../../public/screens/assistant.png'
import crashes from '../../../public/screens/crashes.png'
import diagnostics from '../../../public/screens/diagnostics.png'
import health from '../../../public/screens/health.png'
import history from '../../../public/screens/history.png'
import inventory from '../../../public/screens/inventory.png'
import reports from '../../../public/screens/reports.png'
import settings from '../../../public/screens/settings.png'
import timeline from '../../../public/screens/timeline.png'
import assistantTr from '../../../public/screens/tr/assistant.png'
import crashesTr from '../../../public/screens/tr/crashes.png'
import diagnosticsTr from '../../../public/screens/tr/diagnostics.png'
import healthTr from '../../../public/screens/tr/health.png'
import historyTr from '../../../public/screens/tr/history.png'
import inventoryTr from '../../../public/screens/tr/inventory.png'
import reportsTr from '../../../public/screens/tr/reports.png'
import settingsTr from '../../../public/screens/tr/settings.png'
import timelineTr from '../../../public/screens/tr/timeline.png'

// Rendered from the real app with sample data by the app repository
// (apps/pulse_app/test/screenshots). Render them again for every release that
// changes a page; nothing here is drawn by hand.
//
// Imported instead of named by their path: the address then changes with the
// picture, so no cache shows the one of an older release.
const SCREENS = {
  timeline: { en: timeline, tr: timelineTr },
  crashes: { en: crashes, tr: crashesTr },
  health: { en: health, tr: healthTr },
  history: { en: history, tr: historyTr },
  inventory: { en: inventory, tr: inventoryTr },
  reports: { en: reports, tr: reportsTr },
  diagnostics: { en: diagnostics, tr: diagnosticsTr },
  assistant: { en: assistant, tr: assistantTr },
  settings: { en: settings, tr: settingsTr },
}

export type AppPage = keyof typeof SCREENS

/** A page of the Pulse app in the language of the visitor. A click opens it in full size. */
export function AppScreen({ page, alt }: { page: AppPage; alt: string }) {
  const { lang } = useLang()
  const screen = SCREENS[page][lang]
  return (
    <a
      href={screen.src}
      target="_blank"
      rel="noreferrer"
      className="block overflow-hidden rounded-2xl bg-[#08080A] shadow-[var(--shadow-lg)] ring-1 ring-[var(--line)]"
    >
      <Image
        src={screen}
        alt={alt}
        className="h-auto w-full"
        sizes="(max-width: 1152px) 100vw, 1152px"
      />
    </a>
  )
}
