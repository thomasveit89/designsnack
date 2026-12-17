'use client'

import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { usePathname, useSearchParams } from 'next/navigation'
import { motion } from 'framer-motion'
import { PrincipleCard } from './PrincipleCard'
import { RESULTS_KEY } from './PrincipleModal'
import {
  EVIDENCE,
  EVIDENCE_RATINGS,
  TYPE_LABELS,
  type EvidenceRating,
  type LibraryTaxonomy,
  type PrincipleType,
  type PrincipleWithSlug,
} from '@/lib/principles-types'

const ease = [0.22, 1, 0.36, 1] as const

type TypeFilter = PrincipleType | 'all'

interface Filters {
  situation: string | null
  goal: string | null
  type: TypeFilter
  evidence: EvidenceRating | null
  tag: string | null
  q: string
}

const TYPE_FILTERS: Array<{ key: TypeFilter; label: string }> = [
  { key: 'all', label: 'All' },
  { key: 'ux_law', label: TYPE_LABELS.ux_law },
  { key: 'cognitive_bias', label: TYPE_LABELS.cognitive_bias },
  { key: 'heuristic', label: TYPE_LABELS.heuristic },
]

const normalize = (s: string) =>
  s
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '') // Prägnanz → pragnanz
    .replace(/(\w)\/(\w)/g, '$1$2') // 'A/B test' and 'ab test' match each other

// Single letters match nearly everything, so they don't count as search terms.
// Short terms must be whole words ('ab' shouldn't hit 'about'); longer ones match from a word start.
// Each term matches from the start of a word. Short terms (like "ab" in "ab test") must be whole
// words, except the last one: that is the word still being typed, so "aes" finds "aesthetic".
const termPatterns = (q: string) => {
  const terms = normalize(q)
    .split(/[^a-z0-9]+/)
    .filter((t) => t.length > 1)
  const typing = /[a-z0-9]$/.test(normalize(q))
  return terms.map(
    (t, i) => new RegExp(t.length <= 3 && !(typing && i === terms.length - 1) ? `\\b${t}\\b` : `\\b${t}`),
  )
}

function readFilters(params: URLSearchParams): Filters {
  const type = params.get('type')
  const evidence = params.get('evidence')
  return {
    situation: params.get('situation'),
    goal: params.get('goal'),
    type: type === 'ux_law' || type === 'cognitive_bias' || type === 'heuristic' ? type : 'all',
    evidence: EVIDENCE_RATINGS.find((r) => r === evidence) ?? null,
    tag: params.get('tag'),
    q: params.get('q') ?? '',
  }
}

function writeUrl(f: Filters) {
  const params = new URLSearchParams()
  if (f.situation) params.set('situation', f.situation)
  if (f.goal) params.set('goal', f.goal)
  if (f.type !== 'all') params.set('type', f.type)
  if (f.evidence) params.set('evidence', f.evidence)
  if (f.tag) params.set('tag', f.tag)
  if (f.q.trim()) params.set('q', f.q) // untrimmed, so the URL echo never eats a space mid-typing
  const qs = params.toString()
  window.history.replaceState(null, '', qs ? `?${qs}` : window.location.pathname)
}

const LAYOUT =
  'lg:grid lg:grid-cols-[280px_minmax(0,1fr)] lg:gap-14 xl:grid-cols-[300px_minmax(0,1fr)] xl:gap-20'
const GRID = 'grid gap-4 sm:grid-cols-2 2xl:grid-cols-3'

/**
 * The full, unfiltered list. The page is prerendered without a query string, so this is what its HTML
 * contains: every principle link is there for search engines and before JavaScript runs.
 * Same layout as the library, so nothing jumps when the filters take over.
 */
export function PrinciplesLibraryFallback({ principles }: { principles: PrincipleWithSlug[] }) {
  return (
    <div className={LAYOUT}>
      <div className="hidden lg:block" />
      <div className="mb-6 h-12 lg:hidden" />
      <div>
        <p className="mb-5 flex min-h-8 items-center text-[16px] font-semibold text-white">
          {principles.length} principles
        </p>
        <div className={GRID}>
          {principles.map((principle) => (
            <div key={principle.id}>
              <PrincipleCard keepScroll principle={principle} />
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export function PrinciplesLibrary({
  principles,
  taxonomy,
}: {
  principles: PrincipleWithSlug[]
  taxonomy: LibraryTaxonomy
}) {
  const searchParams = useSearchParams()
  const [filters, setFilters] = useState<Filters>(() => readFilters(new URLSearchParams(searchParams.toString())))
  // Sections start collapsed; one opens by itself when the URL already sets it.
  const [open, setOpen] = useState({
    situation: !!filters.situation,
    goal: !!filters.goal,
    type: filters.type !== 'all',
    evidence: !!filters.evidence,
  })
  const [sheetOpen, setSheetOpen] = useState(false)
  // The list is already on screen when this component takes over from the fallback, so it only
  // fades in after a filter changes.
  const [interacted, setInteracted] = useState(false)
  const resultsRef = useRef<HTMLDivElement>(null)
  const filtersRef = useRef(filters)

  // Follow in-app navigation to a new query string (e.g. a tag link from a detail page).
  // While a principle is open over the list, the URL belongs to the modal: keep the list as it was.
  const pathname = usePathname()
  const onList = pathname === '/laws-and-patterns'
  const paramString = searchParams.toString()
  useEffect(() => {
    if (!onList) return
    const next = readFilters(new URLSearchParams(paramString))
    filtersRef.current = next
    setFilters(next)
  }, [paramString, onList])

  const hasTaxonomy = taxonomy.situations.length > 0
  const hasEvidence = principles.some((p) => p.evidence)

  // Searchable text per principle, built once.
  const haystacks = useMemo(() => {
    const situationLabel = new Map(taxonomy.situations.map((x) => [x.id, x.label]))
    const goalLabel = new Map(taxonomy.goals.map((x) => [x.id, x.label]))
    const map = new Map<string, string>()
    for (const p of principles) {
      const facet = taxonomy.facets[p.id]
      map.set(
        p.id,
        normalize(
          [
            p.title,
            p.oneLiner,
            p.definition,
            p.tags.join(' '),
            facet?.text ?? '',
            facet?.situations.map((x) => situationLabel.get(x.id)).join(' ') ?? '',
            facet?.goals.map((g) => goalLabel.get(g)).join(' ') ?? '',
          ].join(' '),
        ),
      )
    }
    return map
  }, [principles, taxonomy])

  const matches = useCallback(
    (p: PrincipleWithSlug, f: Filters) => {
      const facet = taxonomy.facets[p.id]
      if (f.situation && !facet?.situations.some((s) => s.id === f.situation)) return false
      if (f.goal && !facet?.goals.includes(f.goal)) return false
      if (f.type !== 'all' && p.type !== f.type) return false
      if (f.evidence && p.evidence?.rating !== f.evidence) return false
      if (f.tag && !p.tags.some((t) => t.toLowerCase() === f.tag!.toLowerCase())) return false
      const terms = termPatterns(f.q)
      if (terms.length) {
        const hay = haystacks.get(p.id) ?? ''
        if (!terms.every((re) => re.test(hay))) return false
      }
      return true
    },
    [taxonomy, haystacks],
  )

  const results = useMemo(() => {
    const list = principles.filter((p) => matches(p, filters))
    const q = normalize(filters.q.trim())
    if (!q) return list
    // Title hits first, keeping alphabetical order within each group.
    const inTitle = (p: PrincipleWithSlug) => normalize(p.title).includes(q)
    return [...list.filter(inTitle), ...list.filter((p) => !inTitle(p))]
  }, [principles, filters, matches])

  // The modal steps through exactly what the list shows.
  useEffect(() => {
    sessionStorage.setItem(RESULTS_KEY, JSON.stringify(results.map((p) => p.slug)))
  }, [results])

  // Counts for each option, given all the other active filters.
  const countFor = useCallback(
    (patch: Partial<Filters>) => principles.filter((p) => matches(p, { ...filters, ...patch })).length,
    [principles, filters, matches],
  )

  // The URL is written outside the state updater: touching history during render upsets the router.
  const update = useCallback((patch: Partial<Filters>) => {
    const next = { ...filtersRef.current, ...patch }
    filtersRef.current = next
    setFilters(next)
    setInteracted(true)
    writeUrl(next)
  }, [])

  // Bring the results back into view when a filter changes far down the page.
  const select = (patch: Partial<Filters>) => {
    update(patch)
    const top = resultsRef.current?.getBoundingClientRect().top ?? 0
    if (top < 0) resultsRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  // '/' focuses search, like most reference sites.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const el = e.target as HTMLElement
      if (e.key !== '/' || (el instanceof Element && el.closest('input, textarea, [contenteditable]'))) return
      if (document.querySelector('[role="dialog"][aria-modal="true"]')) return
      // The field exists twice (sidebar and mobile bar); focus the visible one.
      const field = [...document.querySelectorAll<HTMLInputElement>('input[data-library-search]')].find(
        (input) => input.offsetParent !== null,
      )
      if (!field) return
      e.preventDefault()
      field.focus()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  // Lock page scroll behind the mobile filter sheet.
  useEffect(() => {
    if (!sheetOpen) return
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = prev
    }
  }, [sheetOpen])

  const situation = taxonomy.situations.find((s) => s.id === filters.situation) ?? null
  const goal = taxonomy.goals.find((g) => g.id === filters.goal) ?? null
  const anyActive =
    !!filters.situation || !!filters.goal || !!filters.tag || !!filters.evidence || filters.type !== 'all' || filters.q.trim() !== ''
  // Badge on the mobile Filters button: everything set inside the sheet (search lives outside it).
  const sheetCount = [filters.situation, filters.goal, filters.tag, filters.evidence, filters.type !== 'all' ? filters.type : null].filter(
    Boolean,
  ).length

  const reset = () => select({ situation: null, goal: null, type: 'all', evidence: null, tag: null, q: '' })

  const searchField = (
    <div className="relative">
      <svg
        className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-white/35"
        viewBox="0 0 16 16"
        fill="none"
        aria-hidden="true"
      >
        <circle cx="7" cy="7" r="5" stroke="currentColor" strokeWidth="1.5" />
        <path d="M11 11L14 14" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
      <input
        data-library-search
        type="search"
        value={filters.q}
        onChange={(e) => update({ q: e.target.value })}
        placeholder="Search principles"
        aria-label="Search principles"
        className="h-12 w-full rounded-xl border border-white/10 bg-white/[0.04] pl-11 pr-10 text-[16px] text-white placeholder:text-white/35 outline-none transition-colors focus:border-white/25 focus:bg-white/[0.06] [&::-webkit-search-cancel-button]:hidden"
      />
      {filters.q ? (
        <button
          onClick={() => update({ q: '' })}
          aria-label="Clear search"
          className="absolute right-3 top-1/2 flex h-6 w-6 -translate-y-1/2 items-center justify-center rounded-full text-white/40 hover:text-white"
        >
          ×
        </button>
      ) : (
        <kbd className="pointer-events-none absolute right-3 top-1/2 hidden -translate-y-1/2 rounded border border-white/10 px-1.5 text-[12px] leading-5 text-white/30 lg:block">
          /
        </kbd>
      )}
    </div>
  )

  const radio = (props: {
    key: string
    label: string
    count: number
    checked: boolean
    onSelect: () => void
    description?: string | null
  }) => (
    <li key={props.key}>
      <button
        role="radio"
        aria-checked={props.checked}
        onClick={props.onSelect}
        className={`group flex w-full items-start gap-3 rounded-lg px-2 py-[7px] text-left transition-colors ${
          props.checked ? 'bg-white/[0.05]' : 'hover:bg-white/[0.03]'
        }`}
      >
        <span
          aria-hidden="true"
          className={`mt-[3px] flex h-4 w-4 shrink-0 items-center justify-center rounded-full border transition-colors ${
            props.checked ? 'border-white' : 'border-white/25 group-hover:border-white/50'
          }`}
        >
          {props.checked && <span className="h-2 w-2 rounded-full bg-white" />}
        </span>
        <span className="min-w-0 flex-1">
          <span
            className={`block text-[16px] leading-[1.35] ${
              props.checked
                ? 'font-semibold text-white'
                : props.count === 0
                  ? 'text-white/25'
                  : 'text-white/60 group-hover:text-white'
            }`}
          >
            {props.label}
          </span>
          {props.checked && props.description && (
            <span className="mt-1 block text-[14px] leading-[1.45] text-white/45">{props.description}</span>
          )}
        </span>
        <span
          className={`mt-[2px] shrink-0 text-[13px] tabular-nums ${props.checked ? 'text-white/60' : 'text-white/25'}`}
          aria-label={`${props.count} principles`}
        >
          {props.count}
        </span>
      </button>
    </li>
  )

  // A collapsible filter group. The header always shows the current choice, so nothing hides behind a fold.
  const section = (props: {
    id: 'situation' | 'goal' | 'type' | 'evidence'
    title: string
    value: string | null
    onClear: () => void
    children: React.ReactNode
  }) => {
    const isOpen = open[props.id]
    return (
      <div className="border-t border-white/[0.08] py-4">
        <div className="flex items-center gap-2">
          <button
            onClick={() => setOpen((o) => ({ ...o, [props.id]: !o[props.id] }))}
            aria-expanded={isOpen}
            className="flex min-w-0 flex-1 items-center gap-2 py-1 text-left"
          >
            <svg
              className={`h-3 w-3 shrink-0 text-white/40 transition-transform ${isOpen ? 'rotate-90' : ''}`}
              viewBox="0 0 12 12"
              fill="none"
              aria-hidden="true"
            >
              <path d="M4.5 2.5L8 6L4.5 9.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            <span className="text-[13px] font-semibold uppercase tracking-[0.12em] text-steel-mist">{props.title}</span>
            <span className={`truncate text-[14px] ${props.value ? 'font-semibold text-white' : 'text-white/35'}`}>
              {props.value ?? 'Any'}
            </span>
          </button>
          {props.value && (
            <button
              onClick={props.onClear}
              aria-label={`Clear ${props.title.toLowerCase()} filter`}
              className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-[16px] text-white/40 hover:bg-white/10 hover:text-white"
            >
              ×
            </button>
          )}
        </div>
        {isOpen && (
          <div role="radiogroup" aria-label={props.title} className="mt-3">
            {props.children}
          </div>
        )}
      </div>
    )
  }

  const filterGroups = (
    <>
      {hasTaxonomy && (
        <>
          {section({
            id: 'situation',
            title: 'Situation',
            value: situation?.label ?? null,
            onClear: () => select({ situation: null }),
            children: (
              <>
                <ul>
                  {radio({
                    key: 'any',
                    label: 'Any situation',
                    count: countFor({ situation: null }),
                    checked: !filters.situation,
                    onSelect: () => select({ situation: null }),
                  })}
                </ul>
                {taxonomy.groups.map((group) => (
                  <div key={group.id} className="mt-4">
                    <p className="mb-1 px-2 text-[12px] font-semibold uppercase tracking-[0.12em] text-white/30">
                      {group.label}
                    </p>
                    <ul>
                      {taxonomy.situations
                        .filter((s) => s.groupId === group.id)
                        .map((s) =>
                          radio({
                            key: s.id,
                            label: s.label,
                            count: countFor({ situation: s.id }),
                            checked: filters.situation === s.id,
                            description: s.description,
                            onSelect: () => select({ situation: filters.situation === s.id ? null : s.id }),
                          }),
                        )}
                    </ul>
                  </div>
                ))}
              </>
            ),
          })}
          {section({
            id: 'goal',
            title: 'Goal',
            value: goal?.label ?? null,
            onClear: () => select({ goal: null }),
            children: (
              <ul>
                {radio({
                  key: 'any',
                  label: 'Any goal',
                  count: countFor({ goal: null }),
                  checked: !filters.goal,
                  onSelect: () => select({ goal: null }),
                })}
                {taxonomy.goals.map((g) =>
                  radio({
                    key: g.id,
                    label: g.label,
                    count: countFor({ goal: g.id }),
                    checked: filters.goal === g.id,
                    description: g.description,
                    onSelect: () => select({ goal: filters.goal === g.id ? null : g.id }),
                  }),
                )}
              </ul>
            ),
          })}
        </>
      )}
      {section({
        id: 'type',
        title: 'Type',
        value: filters.type === 'all' ? null : TYPE_LABELS[filters.type],
        onClear: () => select({ type: 'all' }),
        children: (
          <ul>
            {TYPE_FILTERS.map(({ key, label }) =>
              radio({
                key,
                label: key === 'all' ? 'Any type' : label,
                count: countFor({ type: key }),
                checked: filters.type === key,
                onSelect: () => select({ type: key }),
              }),
            )}
          </ul>
        ),
      })}
      {hasEvidence &&
        section({
          id: 'evidence',
          title: 'Evidence',
          value: filters.evidence ? EVIDENCE[filters.evidence].label : null,
          onClear: () => select({ evidence: null }),
          children: (
            <ul>
              {radio({
                key: 'any',
                label: 'Any evidence',
                count: countFor({ evidence: null }),
                checked: !filters.evidence,
                onSelect: () => select({ evidence: null }),
              })}
              {EVIDENCE_RATINGS.map((r) =>
                radio({
                  key: r,
                  label: EVIDENCE[r].label,
                  count: countFor({ evidence: r }),
                  checked: filters.evidence === r,
                  description: EVIDENCE[r].description,
                  onSelect: () => select({ evidence: filters.evidence === r ? null : r }),
                }),
              )}
            </ul>
          ),
        })}
      {filters.tag && (
        <div className="flex items-center gap-2 border-t border-white/[0.08] py-4">
          <span className="text-[13px] font-semibold uppercase tracking-[0.12em] text-steel-mist">Topic</span>
          <span className="truncate text-[14px] font-semibold text-white">{filters.tag}</span>
          <button
            onClick={() => select({ tag: null })}
            aria-label="Clear topic filter"
            className="ml-auto flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-[16px] text-white/40 hover:bg-white/10 hover:text-white"
          >
            ×
          </button>
        </div>
      )}
    </>
  )

  const resetButton = (
    <button
      onClick={reset}
      disabled={!anyActive}
      className="text-[15px] font-semibold text-white/70 underline-offset-4 transition-opacity hover:text-white hover:underline disabled:pointer-events-none disabled:opacity-0"
    >
      Reset all
    </button>
  )

  // One quiet line above the grid replaces the old results heading.
  const summary = [situation?.label, goal?.label, filters.type !== 'all' ? TYPE_LABELS[filters.type] : null, filters.evidence ? EVIDENCE[filters.evidence].label : null, filters.tag, filters.q.trim() ? `“${filters.q.trim()}”` : null].filter(Boolean)

  return (
    <div className={LAYOUT}>
      {/* Filter panel (desktop) */}
      <aside className="hidden lg:block" aria-label="Filter principles">
        <div className="sticky top-8 -mr-4 max-h-[calc(100dvh-4rem)] overflow-y-auto overscroll-contain pb-10 pr-4 [scrollbar-color:rgba(255,255,255,0.12)_transparent] [scrollbar-width:thin]">
          <div className="mb-4 flex h-8 items-center justify-between">
            <h2 className="text-[18px] font-bold text-white">Filters</h2>
            {resetButton}
          </div>
          <div className="mb-4">{searchField}</div>
          {filterGroups}
        </div>
      </aside>

      {/* Search + filters button (mobile) */}
      <div className="mb-6 flex gap-2 lg:hidden">
        <div className="flex-1">{searchField}</div>
        <button
          onClick={() => setSheetOpen(true)}
          className="flex h-12 shrink-0 items-center gap-2 rounded-xl border border-white/10 bg-white/[0.04] px-4 text-[16px] font-semibold text-white/80"
        >
          Filters
          {sheetCount > 0 && (
            <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-white px-1.5 text-[12px] text-black">
              {sheetCount}
            </span>
          )}
        </button>
      </div>

      {/* Results */}
      <div ref={resultsRef} className="scroll-mt-8">
        <p className="mb-5 flex min-h-8 flex-wrap items-center gap-x-2 text-[16px] text-white/45" aria-live="polite">
          <span className="font-semibold text-white">
            {results.length} {results.length === 1 ? 'principle' : 'principles'}
          </span>
          {summary.map((s) => (
            <span key={s} className="flex items-center gap-2">
              <span aria-hidden="true">·</span>
              {s}
            </span>
          ))}
        </p>

        {results.length > 0 ? (
          <motion.div
            key={`${filters.situation}|${filters.goal}|${filters.type}|${filters.evidence}|${filters.tag}`}
            initial={interacted && { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, ease }}
            className={GRID}
          >
            {results.map((principle, i) => (
              <motion.div
                key={principle.id}
                initial={interacted && { opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, ease, delay: Math.min(i * 0.03, 0.3) }}
              >
                <PrincipleCard
                  keepScroll
                  principle={principle}
                  context={
                    filters.situation
                      ? taxonomy.facets[principle.id]?.situations.find((s) => s.id === filters.situation)?.scenario
                      : undefined
                  }
                />
              </motion.div>
            ))}
          </motion.div>
        ) : (
          <div className="rounded-xl border border-white/8 px-6 py-16 text-center">
            <p className="text-[18px] text-white/60">No principles match these filters.</p>
            <button onClick={reset} className="mt-4 text-[16px] font-semibold text-white underline underline-offset-4">
              Reset all filters
            </button>
          </div>
        )}
      </div>

      {/* Filter sheet (mobile) */}
      {sheetOpen && (
        <div className="fixed inset-0 z-50 flex flex-col bg-[#06080E] lg:hidden" role="dialog" aria-modal="true" aria-label="Filters">
          <div className="flex items-center gap-4 border-b border-white/8 px-5 py-3">
            <span className="flex-1 text-[18px] font-bold text-white">Filters</span>
            {resetButton}
            <button
              onClick={() => setSheetOpen(false)}
              aria-label="Close filters"
              className="flex h-10 w-10 items-center justify-center rounded-full text-[24px] text-white/60 hover:text-white"
            >
              ×
            </button>
          </div>
          <div className="flex-1 overflow-y-auto overscroll-contain px-5 pb-6">{filterGroups}</div>
          <div className="border-t border-white/8 p-4">
            <button onClick={() => setSheetOpen(false)} className="h-12 w-full rounded-xl bg-white text-[16px] font-bold text-black">
              Show {results.length} {results.length === 1 ? 'principle' : 'principles'}
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
