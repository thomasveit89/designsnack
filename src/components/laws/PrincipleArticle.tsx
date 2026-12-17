'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import type { ReactNode } from 'react'
import {
  TYPE_LABELS,
  type PrincipleWithSlug,
  type PrincipleType,
  type PrincipleExample,
} from '@/lib/principles-types'
import { EvidenceNote } from './EvidenceLabel'
import { PrincipleArt, hasPrincipleImage } from './PrincipleArt'

const ease = [0.22, 1, 0.36, 1] as const

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 16 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.5, delay, ease },
})

export function typeBadgeClass(type: PrincipleType) {
  switch (type) {
    case 'ux_law':
      return 'bg-[#0d1e2e] text-[#7ab3d0] border-[#1a3a52]'
    case 'cognitive_bias':
      return 'bg-[#15102a] text-[#a890d0] border-[#2a1e50]'
    case 'heuristic':
      return 'bg-[#0d1e16] text-[#72b494] border-[#1a3a28]'
  }
}

/**
 * One row of the body grid: a label column on the left, content on the right.
 * Every section uses it, so they all start on the same line.
 */
function Row({
  label,
  labelClass = 'text-steel-mist',
  id,
  children,
}: {
  label: string
  labelClass?: string
  id?: string
  children: ReactNode
}) {
  return (
    <section
      id={id}
      className="grid scroll-mt-24 gap-4 border-t border-white/[0.07] py-8 @3xl:grid-cols-[180px_minmax(0,1fr)] @3xl:gap-10 @3xl:py-10 @5xl:grid-cols-[220px_minmax(0,1fr)]"
    >
      <h2 className={`text-[13px] font-semibold uppercase leading-[1.5] tracking-[0.12em] @3xl:pt-[5px] ${labelClass}`}>
        {label}
      </h2>
      <div className="min-w-0">{children}</div>
    </section>
  )
}

function Checklist({ items, tone }: { items: string[]; tone: 'do' | 'avoid' }) {
  const color = tone === 'do' ? 'text-[#72b494]' : 'text-[#d47a7a]'
  return (
    <ul className="max-w-[68ch] space-y-3.5">
      {items.map((item, i) => (
        <li key={i} className="flex items-start gap-3 text-[18px] leading-[1.6] text-white/75">
          <span className={`flex h-[1lh] shrink-0 items-center ${color}`}>
            {tone === 'do' ? (
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                <path d="M2.5 8.5L6 12L13.5 4" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            ) : (
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                <path d="M4 4L12 12M12 4L4 12" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
              </svg>
            )}
          </span>
          {item}
        </li>
      ))}
    </ul>
  )
}

/** A source as text, with any web address in it as a short link. */
function Source({ text }: { text: string }) {
  return text.split(/(https?:\/\/\S+)/).map((part, i) =>
    /^https?:/.test(part) ? (
      <a
        key={i}
        href={part}
        target="_blank"
        rel="noopener noreferrer"
        className="underline decoration-white/25 underline-offset-4 transition-colors hover:text-white"
      >
        {part.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '')}
      </a>
    ) : (
      part
    ),
  )
}

/** The principle itself: shared by the full page and the modal over the library. */
export function PrincipleArticle({
  principle,
  examples,
  titleId,
}: {
  principle: PrincipleWithSlug
  examples: PrincipleExample[]
  titleId?: string
}) {
  const hasImage = hasPrincipleImage(principle.slug)
  const situations = [...new Map(examples.map((e) => [e.situation.id, e.situation])).values()]

  return (
    <article className="@container">
      {/* Head: type, title, one-liner */}
      <header className="mb-8 @3xl:mb-10">
        <motion.span
          {...fadeUp(0)}
          className={`mb-5 inline-block rounded-full border px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.12em] ${typeBadgeClass(principle.type)}`}
        >
          {TYPE_LABELS[principle.type]}
        </motion.span>
        <motion.h1
          {...fadeUp(0.05)}
          id={titleId}
          className="mb-5 font-black leading-[0.9] text-white"
          style={{ fontSize: 'clamp(40px, 8.5cqi, 104px)', letterSpacing: '-0.05em' }}
        >
          {principle.title}
        </motion.h1>
        <motion.p
          {...fadeUp(0.1)}
          className="max-w-2xl font-medium leading-[1.5] text-white/60"
          style={{ fontSize: 'clamp(18px, 2cqi, 24px)' }}
        >
          {principle.oneLiner}
        </motion.p>
        {principle.evidence && (
          <motion.div {...fadeUp(0.12)} className="mt-6">
            <EvidenceNote evidence={principle.evidence} />
          </motion.div>
        )}
      </header>

      {/* Image beside the definition, so the idea reads in one view */}
      <motion.div
        {...fadeUp(0.15)}
        className="mb-10 grid gap-8 @3xl:mb-14 @3xl:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)] @3xl:items-center @3xl:gap-10 @5xl:gap-14"
      >
        <div className="overflow-hidden rounded-[16px]">
          <PrincipleArt
            slug={principle.slug}
            category={principle.category}
            className={`w-full ${hasImage ? 'aspect-[3/2]' : 'aspect-[4/3]'}`}
            sizes="(min-width: 1024px) 720px, 100vw"
            priority
          />
        </div>
        <div>
          <h2 className="mb-4 text-[13px] font-semibold uppercase tracking-[0.12em] text-steel-mist">Definition</h2>
          <p className="leading-[1.6] text-white/80" style={{ fontSize: 'clamp(18px, 1.9cqi, 22px)' }}>
            {principle.definition}
          </p>
        </div>
      </motion.div>

      {/* Body: one grid for every section */}
      <div className="border-b border-white/[0.07]">
        {examples.length > 0 ? (
          <Row label="In practice" id="in-practice">
            <ol className="space-y-8 @3xl:space-y-10">
              {examples.map((ex, i) => (
                <li key={i} className="max-w-[68ch]">
                  <Link
                    href={`/laws-and-patterns?situation=${ex.situation.id}`}
                    className="mb-2 inline-block text-[13px] font-semibold uppercase tracking-[0.1em] text-white/40 transition-colors hover:text-white"
                  >
                    {ex.situation.label}
                  </Link>
                  <p className="text-[19px] leading-[1.5] text-white @3xl:text-[20px]">{ex.scenario}</p>
                  <p className="mt-2.5 text-[17px] leading-[1.65] text-white/60 @3xl:text-[18px]">{ex.guidance}</p>
                  {ex.basis === 'research' && ex.source && (
                    <p className="mt-3 text-[14px] leading-[1.5] text-white/35">Research: {ex.source}</p>
                  )}
                </li>
              ))}
            </ol>
          </Row>
        ) : (
          principle.appliesWhen.length > 0 && (
            <Row label="When to apply">
              <ul className="max-w-[68ch] space-y-3 text-[18px] leading-[1.6] text-white/75">
                {principle.appliesWhen.map((item, i) => (
                  <li key={i}>{item.charAt(0).toUpperCase() + item.slice(1)}</li>
                ))}
              </ul>
            </Row>
          )
        )}

        {principle.do.length > 0 && (
          <Row label="Do" labelClass="text-[#72b494]">
            <Checklist items={principle.do} tone="do" />
          </Row>
        )}
        {principle.dont.length > 0 && (
          <Row label="Avoid" labelClass="text-[#d47a7a]">
            <Checklist items={principle.dont} tone="avoid" />
          </Row>
        )}

        {(situations.length > 0 || principle.tags.length > 0) && (
          <Row label={situations.length ? 'Situations' : 'Related topics'}>
            <div className="flex flex-wrap gap-2">
              {(situations.length
                ? situations.map((s) => ({ key: s.id, label: s.label, href: `/laws-and-patterns?situation=${s.id}` }))
                : principle.tags.map((t) => ({ key: t, label: t, href: `/laws-and-patterns?tag=${encodeURIComponent(t)}` }))
              ).map((l) => (
                <Link
                  key={l.key}
                  href={l.href}
                  className="group inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-4 py-2 text-[15px] font-medium text-white/60 transition-colors hover:border-white/25 hover:text-white"
                >
                  {l.label}
                  <span aria-hidden="true" className="text-white/30 transition-transform group-hover:translate-x-0.5 group-hover:text-white/70">
                    →
                  </span>
                </Link>
              ))}
            </div>
          </Row>
        )}

        {principle.sources.length > 0 && (
          <Row label="Sources">
            <ul className="max-w-[68ch] space-y-2.5 text-[16px] leading-[1.55] text-white/60 [overflow-wrap:anywhere]">
              {principle.sources.map((s) => (
                <li key={s}>
                  <Source text={s} />
                </li>
              ))}
            </ul>
          </Row>
        )}
      </div>
    </article>
  )
}
