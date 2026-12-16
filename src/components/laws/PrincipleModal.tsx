'use client'

import { useRouter } from 'next/navigation'
import { motion } from 'framer-motion'
import { useCallback, useEffect, useRef, useState } from 'react'
import type { PrincipleExample, PrincipleWithSlug } from '@/lib/principles-types'
import { PrincipleArticle } from './PrincipleArticle'

/** Key under which the library keeps its current (filtered) order, for previous/next. */
export const RESULTS_KEY = 'laws:results'

const ease = [0.22, 1, 0.36, 1] as const

function readOrder(slug: string, allSlugs: string[]): string[] {
  try {
    const stored = JSON.parse(sessionStorage.getItem(RESULTS_KEY) ?? 'null')
    if (Array.isArray(stored) && stored.includes(slug)) return stored
  } catch {
    // fall through to the full library order
  }
  return allSlugs
}

export function PrincipleModal({
  principle,
  examples,
  allSlugs,
}: {
  principle: PrincipleWithSlug
  examples: PrincipleExample[]
  allSlugs: string[]
}) {
  const router = useRouter()
  const panelRef = useRef<HTMLDivElement>(null)
  const [order, setOrder] = useState<string[]>(allSlugs)

  useEffect(() => setOrder(readOrder(principle.slug, allSlugs)), [principle.slug, allSlugs])

  const index = order.indexOf(principle.slug)
  const prev = index > 0 ? order[index - 1] : null
  const next = index >= 0 && index < order.length - 1 ? order[index + 1] : null

  const close = useCallback(() => router.back(), [router])
  // Replace, so Back still closes the modal instead of stepping through every principle seen.
  const go = useCallback(
    (slug: string | null) => slug && router.replace(`/laws-and-patterns/${slug}`, { scroll: false }),
    [router],
  )

  // Keyboard: Esc closes, arrow keys step through the list.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.target instanceof Element && e.target.closest('input, textarea, [contenteditable]')) return
      if (e.key === 'Escape') close()
      else if (e.key === 'ArrowLeft') go(prev)
      else if (e.key === 'ArrowRight') go(next)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [close, go, prev, next])

  // Lock the page behind, and move focus into the dialog.
  useEffect(() => {
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    panelRef.current?.focus({ preventScroll: true })
    return () => {
      document.body.style.overflow = prevOverflow
    }
  }, [])

  // A new principle starts at the top (or at the examples, when a situation card asked for them),
  // and the tab title follows along.
  useEffect(() => {
    const panel = panelRef.current
    if (!panel) return
    const target = window.location.hash ? panel.querySelector<HTMLElement>(window.location.hash) : null
    if (target) panel.scrollTop = target.offsetTop - 80
    else panel.scrollTop = 0
    const previousTitle = document.title
    document.title = `${principle.title} — Laws & Patterns — DESIGNSNACK`
    return () => {
      document.title = previousTitle
    }
  }, [principle.slug, principle.title])

  const arrow = (slug: string | null, dir: 'prev' | 'next') => (
    <button
      onClick={() => go(slug)}
      disabled={!slug}
      aria-label={dir === 'prev' ? 'Previous principle' : 'Next principle'}
      className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-white/70 transition-colors hover:border-white/30 hover:text-white disabled:pointer-events-none disabled:opacity-30"
    >
      <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
        <path
          d={dir === 'prev' ? 'M9 11L5 7L9 3' : 'M5 3L9 7L5 11'}
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </button>
  )

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center md:p-8 lg:p-12" role="presentation">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.25 }}
        onClick={close}
        className="absolute inset-0 bg-black/70 backdrop-blur-[3px]"
        aria-hidden="true"
      />
      <motion.div
        ref={panelRef}
        tabIndex={-1}
        role="dialog"
        aria-modal="true"
        aria-labelledby="principle-modal-title"
        initial={{ y: 24, scale: 0.98, opacity: 0 }}
        animate={{ y: 0, scale: 1, opacity: 1 }}
        transition={{ duration: 0.4, ease }}
        className="relative h-dvh w-full max-w-[1040px] overflow-y-auto overscroll-contain bg-[#080B12] md:h-auto md:max-h-full md:rounded-2xl md:border md:border-white/[0.08] md:shadow-[0_40px_120px_rgba(0,0,0,0.6)] outline-none [scrollbar-color:rgba(255,255,255,0.12)_transparent] [scrollbar-width:thin]"
      >
        {/* Toolbar */}
        <div className="sticky top-0 z-10 flex items-center gap-2 border-b border-white/[0.06] bg-[#080B12]/90 px-5 py-3 backdrop-blur md:px-10">
          {arrow(prev, 'prev')}
          {arrow(next, 'next')}
          {index >= 0 && (
            <span className="ml-2 text-[14px] tabular-nums text-white/40">
              {index + 1} of {order.length}
            </span>
          )}
          <a
            href={`/laws-and-patterns/${principle.slug}`}
            className="ml-auto hidden text-[14px] font-semibold text-white/60 underline-offset-4 transition-colors hover:text-white hover:underline sm:block"
          >
            Open as page
          </a>
          <button
            onClick={close}
            aria-label="Close"
            className="ml-2 flex h-10 w-10 items-center justify-center rounded-full text-[24px] leading-none text-white/60 transition-colors hover:bg-white/10 hover:text-white max-sm:ml-auto"
          >
            ×
          </button>
        </div>

        <div key={principle.slug} className="px-5 pb-20 pt-8 md:px-10 md:pt-10">
          <PrincipleArticle principle={principle} examples={examples} titleId="principle-modal-title" />
        </div>
      </motion.div>
    </div>
  )
}
