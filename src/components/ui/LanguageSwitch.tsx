'use client'

import { FlagEn, FlagTr } from '@/components/demo/flags'
import { useLang, type Lang } from '@/lib/i18n'
import { cn } from '@/lib/cn'

const LANGUAGES: { code: Lang; label: string; Flag: typeof FlagEn }[] = [
  { code: 'en', label: 'English', Flag: FlagEn },
  { code: 'tr', label: 'Türkçe', Flag: FlagTr },
]

/** English or Turkish, for the whole site. */
export function LanguageSwitch() {
  const { lang, setLang, t } = useLang()

  return (
    <div
      className="flex shrink-0 items-center gap-0.5 rounded-full bg-[var(--tile)] p-1 ring-1 ring-[var(--line)]"
      role="group"
      aria-label={t.nav.language}
    >
      {LANGUAGES.map(({ code, label, Flag }) => (
        <button
          key={code}
          type="button"
          lang={code}
          aria-label={label}
          aria-pressed={lang === code}
          className={cn(
            'flex items-center gap-1.5 rounded-full px-2 py-1.5 text-[11px] font-semibold uppercase transition-all',
            lang === code
              ? 'bg-[var(--surface)] text-[var(--fg)] shadow-[var(--shadow-sm)] ring-1 ring-[var(--line)]'
              : 'text-[var(--fg-dim)] opacity-70 hover:opacity-100',
          )}
          onClick={() => setLang(code)}
        >
          <Flag className="rounded-[3px]" />
          <span className="hidden xl:inline">{code}</span>
        </button>
      ))}
    </div>
  )
}
