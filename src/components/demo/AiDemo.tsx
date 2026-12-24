'use client'

import { useEffect, useState } from 'react'
import { ChevronDown, ChevronRight, Lock, Send } from 'lucide-react'
import { useReducedMotion } from 'framer-motion'
import { cn } from '@/lib/cn'
import { useLang, type Lang } from '@/lib/i18n'
import { SCENES, type Scene, type Words } from './assistantScenes'
import { PulseAppShell } from './PulseAppShell'
import { DemoFrame, PULSE_COLORS, ScaleToFit } from './shared'

const HOLD_MS = 6000
const KEY_MS = 32
const THINK_MS = 700
const READ_MS = 600
const LETTERS_AT_ONCE = 3
const STREAM_MS = 24

const lettersOf = (scene: Scene) =>
  scene.answer.flat().reduce((sum, words) => sum + words.text.length, 0)

type View = {
  scene: number
  /** The next question, as far as it is typed. */
  typed: string
  hasRead: boolean
  letters: number
}

/** The Assistant page of Pulse in the language of the visitor. */
export function AiDemo() {
  const { lang, t } = useLang()

  return (
    <DemoFrame>
      <div role="img" aria-label={t.assistantDemo.label}>
        <ScaleToFit width={1120} height={640}>
          {/* The key starts the demo over when the language changes. */}
          <AssistantPage key={lang} lang={lang} />
        </ScaleToFit>
      </div>
    </DemoFrame>
  )
}

/** Asks one question after another. */
function AssistantPage({ lang }: { lang: Lang }) {
  const words = useLang().t.assistantDemo
  const scenes = SCENES[lang]
  const reduceMotion = useReducedMotion()
  const [view, setView] = useState<View>({
    scene: 0,
    typed: '',
    hasRead: true,
    letters: lettersOf(scenes[0]),
  })

  useEffect(() => {
    if (reduceMotion) return

    let timer = 0
    let stopped = false
    const wait = (ms: number) =>
      new Promise<void>((resolve) => {
        timer = window.setTimeout(resolve, ms)
      })

    async function play() {
      for (let index = 1; ; index++) {
        const scene = index % scenes.length
        const { question } = scenes[scene]
        await wait(HOLD_MS)
        for (let letter = 1; letter <= question.length; letter++) {
          if (stopped) return
          setView((current) => ({ ...current, typed: question.slice(0, letter) }))
          await wait(KEY_MS)
        }
        await wait(THINK_MS)
        if (stopped) return
        setView({ scene, typed: '', hasRead: false, letters: 0 })
        await wait(THINK_MS)
        if (stopped) return
        setView((current) => ({ ...current, hasRead: true }))
        await wait(READ_MS)
        const total = lettersOf(scenes[scene])
        for (let letters = 0; letters < total; letters += LETTERS_AT_ONCE) {
          if (stopped) return
          setView((current) => ({ ...current, letters: letters + LETTERS_AT_ONCE }))
          await wait(STREAM_MS)
        }
      }
    }

    void play()
    return () => {
      stopped = true
      window.clearTimeout(timer)
    }
  }, [reduceMotion, scenes])

  const scene = scenes[view.scene]
  const isDone = view.letters >= lettersOf(scene)

  return (
    <PulseAppShell active="assistant" className="h-[640px] w-[1120px]">
      <div className="flex h-full flex-col">
        <header className="flex items-start justify-between px-6 pt-2 pb-5">
          <div>
            <p className="text-[28px] leading-tight font-semibold tracking-[-0.03em]">
              {scene.question}
            </p>
            <p className="mt-1.5 text-[12px] text-white/55">
              {isDone ? words.answered : words.thinking}
            </p>
          </div>
          <Pill>{words.newConversation}</Pill>
        </header>

        <div className="flex min-h-0 flex-1 border-y border-white/[0.08]">
          <div className="flex flex-1 flex-col px-6 pt-6 pb-4">
            <Answer scene={scene} letters={view.letters} />
            <div className={cn('mt-auto transition-opacity', !isDone && 'opacity-0')}>
              <p className="pb-2.5 text-[12px] text-white/55">{words.askNext}</p>
              {scene.next.map((question) => (
                <p
                  key={question}
                  className="flex items-center justify-between border-t border-white/[0.08] py-2.5 text-[12.5px] text-white/65"
                >
                  {question}
                  <ChevronRight className="size-3.5" />
                </p>
              ))}
            </div>
          </div>

          <aside className="w-[380px] shrink-0 border-l border-white/[0.08] px-6 pt-6">
            <p className="text-[13.5px] font-semibold">{words.read}</p>
            {view.hasRead ? (
              <Read read={scene.read} canBeWrong={words.canBeWrong} />
            ) : (
              <p className="mt-1 text-[12px] text-white/55">{words.nothingRead}</p>
            )}
          </aside>
        </div>

        <footer
          className="flex h-[76px] shrink-0 items-center gap-6 px-6"
          style={{ background: PULSE_COLORS.bar }}
        >
          <div className="flex h-11 flex-1 items-center justify-between rounded-[9px] border border-white/[0.12] bg-[#08080A] pr-1.5 pl-4 text-[13px]">
            <span className={view.typed ? 'text-white' : 'text-white/50'}>
              {view.typed || words.hint}
            </span>
            <span
              className={cn(
                'flex size-8 items-center justify-center rounded-[7px]',
                view.typed ? 'text-[#08080A]' : 'bg-[#1E1E23] text-white/55',
              )}
              style={view.typed ? { background: PULSE_COLORS.lime } : undefined}
            >
              <Send className="size-3.5" />
            </span>
          </div>
          <div className="w-[200px]">
            <p className="flex items-center gap-1.5 text-[12.5px] font-semibold">
              Ollama, qwen3:8b
              <ChevronDown className="size-3.5" />
            </p>
            <p className="mt-1 flex items-center gap-1.5 text-[11px] text-white/55">
              <Lock className="size-3" />
              {words.staysHere}
            </p>
          </div>
        </footer>
      </div>
    </PulseAppShell>
  )
}

/** The first `letters` letters of the answer. */
function Answer({ scene, letters }: { scene: Scene; letters: number }) {
  const words = scene.answer.flat()
  const startOf = (part: Words) =>
    words.slice(0, words.indexOf(part)).reduce((sum, before) => sum + before.text.length, 0)

  return (
    <div className="space-y-3.5 text-[15px] leading-[1.6] tracking-[-0.01em]">
      {scene.answer.map((paragraph) => (
        <p key={paragraph[0].text}>
          {paragraph.map((part) => {
            const shown = part.text.slice(0, Math.max(0, letters - startOf(part)))
            return (
              <span key={part.text} className={part.bold ? 'font-semibold' : undefined}>
                {shown}
              </span>
            )
          })}
        </p>
      ))}
    </div>
  )
}

function Read({ read, canBeWrong }: { read: Scene['read']; canBeWrong: string }) {
  return (
    <>
      <p className="mt-1 mb-4 text-[12px] text-white/55">{read.sentence}</p>
      {read.lanes?.map((lane) => (
        <div key={lane.name} className="flex h-[31px] items-center text-[12px]">
          <span className="w-[112px]">{lane.name}</span>
          <span className="relative h-full flex-1 border-b border-white/[0.08]">
            {lane.marks.map((mark) => (
              <span
                key={mark}
                className="absolute top-2 h-[15px] w-[6px] rounded-[2px]"
                style={{ left: `${mark}%`, background: lane.color }}
              />
            ))}
          </span>
          <span className="w-8 text-right font-semibold">{lane.marks.length}</span>
        </div>
      ))}
      {read.rows?.map(([name, value]) => (
        <p
          key={name}
          className="flex h-[31px] items-center justify-between border-b border-white/[0.08] text-[12px]"
        >
          <span className="text-white/65">{name}</span>
          <span className="font-semibold">{value}</span>
        </p>
      ))}
      <div className="mt-4">
        <Pill>{read.open}</Pill>
      </div>
      <p className="mt-5 border-t border-white/[0.08] pt-4 text-[11px] leading-normal text-white/45">
        {canBeWrong}
      </p>
    </>
  )
}

function Pill({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-block rounded-[8px] border border-white/[0.1] bg-[#17171B] px-3.5 py-2 text-[11.5px] font-semibold">
      {children}
    </span>
  )
}
