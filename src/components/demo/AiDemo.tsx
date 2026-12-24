'use client'

import { useEffect, useState } from 'react'
import { ChevronDown, ChevronRight, Lock, Send } from 'lucide-react'
import { useReducedMotion } from 'framer-motion'
import { cn } from '@/lib/cn'
import { PulseAppShell } from './PulseAppShell'
import { DemoFrame, PULSE_COLORS, ScaleToFit } from './shared'

type Words = { text: string; bold?: boolean }

/** One app of a crash list; `marks` are its crashes, in percent of the month. */
type Lane = { name: string; marks: number[]; color: string }

type Scene = {
  question: string
  answer: Words[][]
  /** What Pulse read, as the app words it. */
  read: { sentence: string; lanes?: Lane[]; rows?: [string, string][]; page: string }
  next: string[]
}

// The same sample PC as in public/screens.
const SCENES: Scene[] = [
  {
    question: 'What crashed on this PC this month?',
    answer: [
      [
        { text: 'Discord crashed 5 times', bold: true },
        {
          text: ', each time in the same file of the NVIDIA graphics driver. The last one was 42 minutes ago.',
        },
      ],
      [
        { text: 'There was also ' },
        { text: 'one blue screen', bold: true },
        { text: ' 4 days ago, because a driver or device took too long to respond.' },
      ],
      [
        {
          text: 'Start with the graphics driver: update or reinstall it from NVIDIA’s website.',
        },
      ],
    ],
    read: {
      sentence: 'Crash history, 30 days, 12 crashes',
      lanes: [
        { name: 'Discord', marks: [30, 52, 69, 88, 98], color: PULSE_COLORS.err },
        { name: 'Windows', marks: [85], color: PULSE_COLORS.err },
        { name: 'Photoshop', marks: [55, 78], color: PULSE_COLORS.warn },
        { name: 'The whole PC', marks: [23, 72], color: PULSE_COLORS.err },
        { name: 'Windows Explorer', marks: [20, 66], color: PULSE_COLORS.err },
      ],
      page: 'Crashes',
    },
    next: [
      'What can I do about the crashes of Discord?',
      'Why is my PC slow?',
      'What is using the most memory?',
    ],
  },
  {
    question: 'What is using the most memory?',
    answer: [
      [
        { text: 'Google Chrome uses the most', bold: true },
        { text: ', 2.55 GB. Visual Studio Code comes next.' },
      ],
      [
        { text: 'In all, 13.5 GB of 32 GB is in use, so ' },
        { text: 'more than half is free', bold: true },
        { text: '. Memory is not what slows this PC down.' },
      ],
    ],
    read: {
      sentence: 'Memory at 09:45',
      rows: [
        ['Memory in use', '13.5 GB of 32 GB'],
        ['Google Chrome', '2.55 GB'],
        ['Visual Studio Code', '1.31 GB'],
        ['Discord', '612 MB'],
        ['Steam', '438 MB'],
      ],
      page: 'System Health',
    },
    next: [
      'What is Google Chrome doing?',
      'Why is my PC slow?',
      'What crashed on this PC this month?',
    ],
  },
  {
    question: 'Is one of my drives running full?',
    answer: [
      [
        { text: 'No.', bold: true },
        { text: ' Drive C: has 519 GB left of 931 GB, and D: has about 0.8 TB left of 2 TB.' },
      ],
      [{ text: 'Both are nearly idle right now.' }],
    ],
    read: {
      sentence: 'Drives at 09:45',
      rows: [
        ['C: Windows', '412 GB of 931 GB'],
        ['D: Games', '1.2 TB of 2 TB'],
        ['Drives read', '3.1 MB/s'],
        ['Drives write', '1.8 MB/s'],
      ],
      page: 'System Health',
    },
    next: [
      'What is using the most memory?',
      'Why is my PC slow?',
      'What crashed on this PC this month?',
    ],
  },
]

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

const FIRST_VIEW: View = { scene: 0, typed: '', hasRead: true, letters: lettersOf(SCENES[0]) }

/** The Assistant page of Pulse, asking one question after another. */
export function AiDemo() {
  const reduceMotion = useReducedMotion()
  const [view, setView] = useState(FIRST_VIEW)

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
        const scene = index % SCENES.length
        const { question } = SCENES[scene]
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
        const total = lettersOf(SCENES[scene])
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
  }, [reduceMotion])

  const scene = SCENES[view.scene]
  const isDone = view.letters >= lettersOf(scene)

  return (
    <DemoFrame>
      <div role="img" aria-label="The Assistant page of Pulse, with sample data">
        <ScaleToFit width={1120} height={640}>
          <PulseAppShell active="Assistant" className="h-[640px] w-[1120px]">
            <div className="flex h-full flex-col">
              <header className="flex items-start justify-between px-6 pt-2 pb-5">
                <div>
                  <p className="text-[28px] leading-tight font-semibold tracking-[-0.03em]">
                    {scene.question}
                  </p>
                  <p className="mt-1.5 text-[12px] text-white/55">
                    {isDone ? 'Answered on this PC at 09:45.' : 'Thinking…'}
                  </p>
                </div>
                <Pill>New conversation</Pill>
              </header>

              <div className="flex min-h-0 flex-1 border-y border-white/[0.08]">
                <div className="flex flex-1 flex-col px-6 pt-6 pb-4">
                  <Answer scene={scene} letters={view.letters} />
                  <div className={cn('mt-auto transition-opacity', !isDone && 'opacity-0')}>
                    <p className="pb-2.5 text-[12px] text-white/55">Ask next</p>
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
                  <p className="text-[13.5px] font-semibold">What it read for this</p>
                  {view.hasRead ? (
                    <Read read={scene.read} />
                  ) : (
                    <p className="mt-1 text-[12px] text-white/55">Nothing yet.</p>
                  )}
                </aside>
              </div>

              <footer
                className="flex h-[76px] shrink-0 items-center gap-6 px-6"
                style={{ background: PULSE_COLORS.bar }}
              >
                <div className="flex h-11 flex-1 items-center justify-between rounded-[9px] border border-white/[0.12] bg-[#08080A] pr-1.5 pl-4 text-[13px]">
                  <span className={view.typed ? 'text-white' : 'text-white/50'}>
                    {view.typed || 'Ask about this PC'}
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
                    Runs on this PC, sends nothing
                  </p>
                </div>
              </footer>
            </div>
          </PulseAppShell>
        </ScaleToFit>
      </div>
    </DemoFrame>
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

function Read({ read }: { read: Scene['read'] }) {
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
        <Pill>Open in {read.page}</Pill>
      </div>
      <p className="mt-5 border-t border-white/[0.08] pt-4 text-[11px] leading-normal text-white/45">
        A local AI can be wrong. This is what Pulse read for it, so you can check the answer.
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
