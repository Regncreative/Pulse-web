import { cn } from '@/lib/cn'
import { SITE } from '@/lib/constants'

type PulseLogoProps = {
  size?: number
  className?: string
  title?: string
}

/**
 * Nine moments, brighter where more happened. Same shape and colors as the app
 * (tools/branding/pulse_logo.py in the Pulse repo).
 */
const COLORS = { busy: '#C8F04A', some: '#8CCB2B', little: '#3F6B1C', quiet: '#303238' }

const PATTERN: (keyof typeof COLORS)[][] = [
  ['quiet', 'busy', 'quiet'],
  ['quiet', 'busy', 'some'],
  ['some', 'busy', 'little'],
]

const CELL = 8
const GAP = 2

/** The Pulse logo. Sharp at 28 px and its multiples. */
export function PulseLogo({ size = 28, className, title = SITE.name }: PulseLogoProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 28 28"
      role="img"
      aria-label={title}
      className={cn('shrink-0', className)}
    >
      {PATTERN.flatMap((shades, row) =>
        shades.map((shade, column) => (
          <rect
            key={`${row}-${column}`}
            x={column * (CELL + GAP)}
            y={row * (CELL + GAP)}
            width={CELL}
            height={CELL}
            rx={2.4}
            fill={COLORS[shade]}
          />
        )),
      )}
    </svg>
  )
}
