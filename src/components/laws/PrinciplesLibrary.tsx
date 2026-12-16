'use client'

import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { useSearchParams } from 'next/navigation'
import { motion } from 'framer-motion'
import { PrincipleCard } from './PrincipleCard'
import {
  TYPE_LABELS,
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
const termPatterns = (q: string) =>
  normalize(q)
    .split(/[^a-z0-9]+/)
    .filter((t) => t.length > 1)
    .map((t) => new RegExp(t.length <= 3 ? `\\b${t}\\b` : `\\b${t}`))

function readFilters(params: URLSearchParams): Filters {
  const type = params.get('type')
  return {
    situation: params.get('situation'),
    goal: params.get('goal'),
    type: type === 'ux_law' || type === 'cognitive_bias' || type === 'heuristic' ? type : 'all',
    tag: params.get('tag'),
    q: params.get('q') ?? '',
  }
}

function writeUrl(f: Filters) {
  const params = new URLSearchParams()
  if (f.situation) params.set('situation', f.situation)
  if (f.goal) params.set('goal', f.goal)
  if (f.type !== 'all') params.set('type', f.type)
  if (f.tag) params.set('tag', f.tag)
  if (f.q.trim()) params.set('q', f.q) // untrimmed, so the URL echo never eats a space mid-typing
  const qs = params.toString()
  window.history.replaceState(null, '', qs ? `?${qs}` : window.location.pathname)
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
  const [panel, setPanel] = useState<'situations' | 'goals'>(filters.goal && !filters.situation ? 'goals' : 'situations')
  const [sheetOpen, setSheetOpen] = useState(false)
  const resultsRef = useRef<HTMLDivElement>(null)
  const filtersRef = useRef(filters)

  // Follow in-app navigation to a new query string (e.g. a tag link from a detail page).
  const paramString = searchParams.toString()
  useEffect(() => {
    const next = readFilters(new URLSearchParams(paramString))
    filtersRef.current = next
    setFilters(next)
  }, [paramString])

  const hasTaxonomy = taxonomy.situations.length > 0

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
      if (e.key !== '/' || el.closest('input, textarea, [contenteditable]')) return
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
  const activeCount = [filters.situation, filters.goal, filters.tag].filter(Boolean).length
  const anyActive = activeCount > 0 || filters.type !== 'all' || filters.q.trim() !== ''

  const heading = situation
    ? { eyebrow: 'Situation', title: situation.label, text: situation.description }
    : goal
      ? { eyebrow: 'Goal', title: goal.label, text: goal.description }
      : filters.tag
        ? { eyebrow: 'Topic', title: filters.tag, text: null }
        : filters.q.trim()
          ? { eyebrow: 'Search', title: `“${filters.q.trim()}”`, text: null }
          : {
              eyebrow: 'Library',
              title: 'All principles',
              text: hasTaxonomy
                ? 'Pick the situation you’re in, or what you want to achieve, to see which principles matter and how they apply.'
                : null,
            }

  // Secondary chips for filters that aren't already the heading.
  const chips: Array<{ label: string; clear: Partial<Filters> }> = []
  if (situation && goal) chips.push({ label: goal.label, clear: { goal: null } })
  if (filters.tag && (situation || goal)) chips.push({ label: `Topic: ${filters.tag}`, clear: { tag: null } })
  if (filters.q.trim() && (situation || goal || filters.tag))
    chips.push({ label: `“${filters.q.trim()}”`, clear: { q: '' } })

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

  const optionList = (
    items: Array<{ id: string; label: string }>,
    key: 'situation' | 'goal',
  ) => (
    <ul className="border-l border-white/[0.08]">
      {items.map((item) => {
        const active = filters[key] === item.id
        const count = countFor({ [key]: item.id })
        return (
          <li key={item.id}>
            <button
              onClick={() => select({ [key]: active ? null : item.id })}
              aria-pressed={active}
              className={`-ml-px flex w-full items-baseline justify-between gap-3 border-l-2 py-[7px] pl-4 text-left text-[16px] leading-[1.35] transition-colors ${
                active
                  ? 'border-steel-mist font-semibold text-white'
                  : count === 0
                    ? 'border-transparent text-white/25 hover:text-white/50'
                    : 'border-transparent text-white/55 hover:text-white'
              }`}
            >
              <span>{item.label}</span>
              <span className={`shrink-0 text-[13px] tabular-nums ${active ? 'text-white/60' : 'text-white/25'}`}>
                {count}
              </span>
            </button>
          </li>
        )
      })}
    </ul>
  )

  const browse = hasTaxonomy && (
    <div>
      <div className="mb-6 flex items-center justify-between gap-3">
        <span className="text-[13px] font-semibold uppercase tracking-[0.12em] text-steel-mist">Browse by</span>
        <div className="flex rounded-full border border-white/8 bg-white/[0.04] p-1" role="tablist">
          {(['situations', 'goals'] as const).map((tab) => (
            <button
              key={tab}
              role="tab"
              aria-selected={panel === tab}
              onClick={() => setPanel(tab)}
              className={`rounded-full px-3 py-1 text-[14px] font-semibold capitalize transition-colors ${
                panel === tab ? 'bg-white text-black' : 'text-white/50 hover:text-white'
              }`}
            >
              {tab === 'situations' ? 'Situation' : 'Goal'}
            </button>
          ))}
        </div>
      </div>

      {panel === 'situations' ? (
        <div className="space-y-7">
          {taxonomy.groups.map((group) => (
            <div key={group.id}>
              <p className="mb-2 text-[12px] font-semibold uppercase tracking-[0.12em] text-white/30">{group.label}</p>
              {optionList(
                taxonomy.situations.filter((s) => s.groupId === group.id),
                'situation',
              )}
            </div>
          ))}
        </div>
      ) : (
        optionList(taxonomy.goals, 'goal')
      )}
    </div>
  )

  return (
    <div className="lg:grid lg:grid-cols-[260px_minmax(0,1fr)] lg:gap-14 xl:grid-cols-[280px_minmax(0,1fr)] xl:gap-20">
      {/* Sidebar (desktop) */}
      <aside className="hidden lg:block" aria-label="Filter principles">
        <div className="sticky top-8 -mr-4 max-h-[calc(100dvh-4rem)] overflow-y-auto overscroll-contain pb-10 pr-4 [scrollbar-color:rgba(255,255,255,0.12)_transparent] [scrollbar-width:thin]">
          <div className="mb-8">{searchField}</div>
          {browse}
        </div>
      </aside>

      {/* Search + filters button (mobile) */}
      <div className="mb-10 flex gap-2 lg:hidden">
        <div className="flex-1">{searchField}</div>
        {hasTaxonomy && (
          <button
            onClick={() => setSheetOpen(true)}
            className="flex h-12 shrink-0 items-center gap-2 rounded-xl border border-white/10 bg-white/[0.04] px-4 text-[16px] font-semibold text-white/80"
          >
            Filters
            {activeCount > 0 && (
              <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-white px-1.5 text-[12px] text-black">
                {activeCount}
              </span>
            )}
          </button>
        )}
      </div>

      {/* Results */}
      <div ref={resultsRef} className="scroll-mt-8">
        <div className="mb-8 md:mb-10">
          <p className="mb-3 text-[13px] font-semibold uppercase tracking-[0.12em] text-steel-mist">{heading.eyebrow}</p>
          <h2
            className="font-black leading-[1.02] text-white"
            style={{ fontSize: 'clamp(30px, 3.2vw, 48px)', letterSpacing: '-0.03em' }}
          >
            {heading.title}
          </h2>
          {heading.text && (
            <p className="mt-4 max-w-[60ch] text-[18px] leading-[1.55] text-white/50">{heading.text}</p>
          )}

          {chips.length > 0 && (
            <div className="mt-5 flex flex-wrap gap-2">
              {chips.map((chip) => (
                <button
                  key={chip.label}
                  onClick={() => select(chip.clear)}
                  className="flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.06] px-3.5 py-1.5 text-[15px] font-semibold text-white/80 hover:bg-white/10"
                  aria-label={`Remove filter ${chip.label}`}
                >
                  {chip.label}
                  <span className="text-white/40">×</span>
                </button>
              ))}
            </div>
          )}

          <div className="mt-8 flex flex-wrap items-center gap-2">
            {TYPE_FILTERS.map(({ key, label }) => {
              const count = countFor({ type: key })
              const isActive = filters.type === key
              return (
                <button
                  key={key}
                  onClick={() => select({ type: key })}
                  aria-pressed={isActive}
                  className={`cursor-pointer rounded-full px-4 py-2 text-[16px] font-semibold transition-all duration-200 ${
                    isActive
                      ? 'bg-white text-black'
                      : 'border border-white/8 bg-white/[0.06] text-white/50 hover:bg-white/10 hover:text-white/80'
                  }`}
                >
                  {label}
                  <span className={`ml-1.5 ${isActive ? 'text-black/50' : 'text-white/30'}`}>{count}</span>
                </button>
              )
            })}
            {anyActive && (
              <button
                onClick={() => select({ situation: null, goal: null, type: 'all', tag: null, q: '' })}
                className="ml-auto text-[15px] font-semibold text-white/40 underline-offset-4 hover:text-white hover:underline"
              >
                Clear all
              </button>
            )}
          </div>
        </div>

        {results.length > 0 ? (
          <motion.div
            key={`${filters.situation}|${filters.goal}|${filters.type}|${filters.tag}`}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, ease }}
            className="grid gap-4 sm:grid-cols-2 2xl:grid-cols-3"
          >
            {results.map((principle, i) => (
              <motion.div
                key={principle.id}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, ease, delay: Math.min(i * 0.03, 0.3) }}
              >
                <PrincipleCard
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
            <button
              onClick={() => select({ situation: null, goal: null, type: 'all', tag: null, q: '' })}
              className="mt-4 text-[16px] font-semibold text-white underline underline-offset-4"
            >
              Clear all filters
            </button>
          </div>
        )}
      </div>

      {/* Filter sheet (mobile) */}
      {sheetOpen && (
        <div className="fixed inset-0 z-50 flex flex-col bg-[#06080E] lg:hidden" role="dialog" aria-modal="true" aria-label="Filters">
          <div className="flex items-center justify-between border-b border-white/8 px-5 py-4">
            <span className="text-[18px] font-bold text-white">Filters</span>
            <button
              onClick={() => setSheetOpen(false)}
              aria-label="Close filters"
              className="flex h-10 w-10 items-center justify-center rounded-full text-[24px] text-white/60 hover:text-white"
            >
              ×
            </button>
          </div>
          <div className="flex-1 overflow-y-auto overscroll-contain px-5 py-6">{browse}</div>
          <div className="border-t border-white/8 p-4">
            <button
              onClick={() => setSheetOpen(false)}
              className="h-12 w-full rounded-xl bg-white text-[16px] font-bold text-black"
            >
              Show {results.length} {results.length === 1 ? 'principle' : 'principles'}
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
