'use client'

import { motion, useReducedMotion } from 'framer-motion'
import { availability } from '@/data/availability'
import { cn } from '@/lib/utils'

const GREEN = '#4ade80'
const AMBER = '#f5b14c'

type Props = {
  variant?: 'short' | 'long'
  size?: 'sm' | 'lg'
  className?: string
}

export function AvailabilityStatus({ variant = 'short', size = 'sm', className }: Props) {
  const reduceMotion = useReducedMotion()
  const color = availability.available ? GREEN : AMBER
  // Only pulse when actually available. A pulsing dot reads as "come in".
  const pulse = availability.available && !reduceMotion

  return (
    <div className={cn('flex items-center gap-2.5 lg:gap-3', className)}>
      <div
        className={cn('relative flex-none rounded-full', size === 'lg' ? 'w-[9px] h-[9px] lg:w-[11px] lg:h-[11px]' : 'w-[7px] h-[7px]')}
        aria-hidden="true"
      >
        {pulse && (
          <>
            <motion.span
              className="absolute inset-0 rounded-full"
              animate={{ scale: [1, 2.5, 3], opacity: [0, 0.25, 0] }}
              transition={{ duration: 3, repeat: Infinity, ease: 'easeOut' }}
              style={{ backgroundColor: color }}
            />
            <motion.span
              className="absolute inset-0 rounded-full"
              animate={{ scale: [1, 2.5, 3], opacity: [0, 0.45, 0] }}
              transition={{ duration: 3, repeat: Infinity, ease: 'easeOut', delay: 1.5 }}
              style={{ backgroundColor: color }}
            />
          </>
        )}
        <span className="absolute inset-0 rounded-full" style={{ backgroundColor: color }} />
      </div>
      <span
        className={cn('font-medium text-muted', size === 'lg' ? 'text-[17px] md:text-[20px] lg:text-[24px]' : 'text-[18px]')}
      >
        {variant === 'long' ? availability.long : availability.short}
      </span>
    </div>
  )
}
