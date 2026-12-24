import type { Lang } from '@/lib/i18n'
import { PULSE_COLORS } from './shared'

export type Words = { text: string; bold?: boolean }

/** One app of a crash list; `marks` are its crashes, in percent of the month. */
type Lane = { name: string; marks: number[]; color: string }

export type Scene = {
  question: string
  answer: Words[][]
  /** What Pulse read, as the app words it. */
  read: { sentence: string; lanes?: Lane[]; rows?: [string, string][]; open: string }
  next: string[]
}

// The same sample PC as in public/screens. The words of both languages come
// from the app (apps/pulse_app/lib/l10n); keep the scenes in the same order.
export const SCENES: Record<Lang, Scene[]> = {
  en: [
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
        open: 'Open in Crashes',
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
        open: 'Open in System Health',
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
        open: 'Open in System Health',
      },
      next: [
        'What is using the most memory?',
        'Why is my PC slow?',
        'What crashed on this PC this month?',
      ],
    },
  ],
  tr: [
    {
      question: 'Bu ay bu bilgisayarda ne çöktü?',
      answer: [
        [
          { text: 'Discord 5 kez çöktü', bold: true },
          {
            text: ', her seferinde NVIDIA ekran kartı sürücüsünün aynı dosyasında. Sonuncusu 42 dakika önceydi.',
          },
        ],
        [
          { text: '4 gün önce ' },
          { text: 'bir mavi ekran', bold: true },
          { text: ' da oldu, çünkü bir sürücü veya aygıt çok geç yanıt verdi.' },
        ],
        [
          {
            text: 'Ekran kartı sürücüsüyle başlayın: NVIDIA’nın sitesinden güncelleyin veya yeniden kurun.',
          },
        ],
      ],
      read: {
        sentence: 'Çökme geçmişi, 30 gün, 12 çökme',
        lanes: [
          { name: 'Discord', marks: [30, 52, 69, 88, 98], color: PULSE_COLORS.err },
          { name: 'Windows', marks: [85], color: PULSE_COLORS.err },
          { name: 'Photoshop', marks: [55, 78], color: PULSE_COLORS.warn },
          { name: 'Bilgisayarın tamamı', marks: [23, 72], color: PULSE_COLORS.err },
          { name: 'Windows Gezgini', marks: [20, 66], color: PULSE_COLORS.err },
        ],
        open: 'Çökmeler sayfasında aç',
      },
      next: [
        'Discord çökmeleri için ne yapabilirim?',
        'Bilgisayarım neden yavaş?',
        'En çok belleği ne kullanıyor?',
      ],
    },
    {
      question: 'En çok belleği ne kullanıyor?',
      answer: [
        [
          { text: 'En çok belleği Google Chrome kullanıyor', bold: true },
          { text: ', 2,55 GB. Ardından Visual Studio Code geliyor.' },
        ],
        [
          { text: 'Toplamda 32 GB belleğin 13,5 GB kadarı kullanılıyor, yani ' },
          { text: 'yarısından fazlası boş', bold: true },
          { text: '. Bu bilgisayarı yavaşlatan bellek değil.' },
        ],
      ],
      read: {
        sentence: 'Bellek, 09:45',
        rows: [
          ['Kullanılan bellek', '13,5 GB / 32 GB'],
          ['Google Chrome', '2,55 GB'],
          ['Visual Studio Code', '1,31 GB'],
          ['Discord', '612 MB'],
          ['Steam', '438 MB'],
        ],
        open: 'Sistem sağlığı sayfasında aç',
      },
      next: [
        'Google Chrome ne yapıyor?',
        'Bilgisayarım neden yavaş?',
        'Bu ay bu bilgisayarda ne çöktü?',
      ],
    },
    {
      question: 'Disklerimden biri dolmak üzere mi?',
      answer: [
        [
          { text: 'Hayır.', bold: true },
          {
            text: ' C: sürücüsünde 931 GB alanın 519 GB kadarı, D: sürücüsünde 2 TB alanın yaklaşık 0,8 TB kadarı boş.',
          },
        ],
        [{ text: 'İkisi de şu anda çok az çalışıyor.' }],
      ],
      read: {
        sentence: 'Diskler, 09:45',
        rows: [
          ['C: Windows', '412 GB / 931 GB'],
          ['D: Oyunlar', '1,2 TB / 2 TB'],
          ['Disk okuma', '3,1 MB/sn'],
          ['Disk yazma', '1,8 MB/sn'],
        ],
        open: 'Sistem sağlığı sayfasında aç',
      },
      next: [
        'En çok belleği ne kullanıyor?',
        'Bilgisayarım neden yavaş?',
        'Bu ay bu bilgisayarda ne çöktü?',
      ],
    },
  ],
}
