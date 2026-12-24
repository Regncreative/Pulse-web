import Image from 'next/image'
import assistant from '../../../public/screens/assistant.png'
import crashes from '../../../public/screens/crashes.png'
import diagnostics from '../../../public/screens/diagnostics.png'
import health from '../../../public/screens/health.png'
import history from '../../../public/screens/history.png'
import inventory from '../../../public/screens/inventory.png'
import reports from '../../../public/screens/reports.png'
import settings from '../../../public/screens/settings.png'
import timeline from '../../../public/screens/timeline.png'

// Rendered from the real app with sample data by the app repository
// (apps/pulse_app/test/screenshots). Render them again for every release that
// changes a page; nothing here is drawn by hand.
//
// Imported instead of named by their path: the address then changes with the
// picture, so no cache shows the one of an older release.
const SCREENS = {
  timeline,
  crashes,
  health,
  history,
  inventory,
  reports,
  diagnostics,
  assistant,
  settings,
}

export type AppPage = keyof typeof SCREENS

/** A page of the Pulse app. A click opens it in full size. */
export function AppScreen({ page, alt }: { page: AppPage; alt: string }) {
  const screen = SCREENS[page]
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
