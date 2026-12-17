// Server-only: imports Supabase. Do not import this in client components.
import { supabase } from './supabase'
import type {
  Principle,
  PrincipleWithSlug,
  PrincipleType,
  PrincipleExample,
  PrincipleEvidence,
  LibraryTaxonomy,
  PrincipleFacets,
} from './principles-types'

export type { Principle, PrincipleWithSlug, PrincipleType, PrincipleExample, LibraryTaxonomy }
export { CATEGORIES, TYPE_LABELS } from './principles-types'
export type { CategoryKey } from './principles-types'

// ─── DB type ─────────────────────────────────────────────────────────────────

interface DbPrinciple {
  id: string
  type: PrincipleType
  title: string
  one_liner: string
  definition: string
  applies_when: string[]
  do_items: string[]
  dont_items: string[]
  tags: string[]
  category: string
  sources: string[]
}

// ─── Slug utils ───────────────────────────────────────────────────────────────

function generateSlug(title: string): string {
  return title
    .toLowerCase()
    .replace(/['']/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
}

function addSlugs(principles: Principle[]): PrincipleWithSlug[] {
  const slugCounts = new Map<string, number>()
  const idToSlug = new Map<string, string>()

  for (const p of principles) {
    let slug = generateSlug(p.title)
    const base = slug
    if (slugCounts.has(base)) {
      const n = slugCounts.get(base)! + 1
      slugCounts.set(base, n)
      slug = `${base}-${n}`
    } else {
      slugCounts.set(base, 1)
    }
    idToSlug.set(p.id, slug)
  }

  return principles.map((p) => ({ ...p, slug: idToSlug.get(p.id)! }))
}

// ─── DB → API transform ───────────────────────────────────────────────────────

function fromDb(db: DbPrinciple): Principle {
  return {
    id: db.id,
    type: db.type,
    title: db.title,
    oneLiner: db.one_liner,
    definition: db.definition,
    appliesWhen: db.applies_when ?? [],
    do: db.do_items ?? [],
    dont: db.dont_items ?? [],
    tags: db.tags ?? [],
    category: db.category,
    sources: db.sources ?? [],
    evidence: null,
  }
}

// ─── Fetch functions ──────────────────────────────────────────────────────────

export async function fetchAllPrinciples(): Promise<PrincipleWithSlug[]> {
  const [{ data, error }, ratings] = await Promise.all([
    supabase.from('principles').select('*').order('title'),
    supabase.from('principle_evidence').select('principle_id, rating, why'),
  ])

  if (error) throw new Error(`Failed to fetch principles: ${error.message}`)

  // Ratings are optional content: without them the page simply shows no label.
  const evidence = new Map<string, PrincipleEvidence>(
    (ratings.data ?? []).map((r) => [r.principle_id, { rating: r.rating, why: r.why }]),
  )
  return addSlugs(
    (data as DbPrinciple[]).map((p) => ({ ...fromDb(p), evidence: evidence.get(p.id) ?? null })),
  )
}

export async function fetchAllPrinciplesSafe(): Promise<PrincipleWithSlug[]> {
  try {
    return await fetchAllPrinciples()
  } catch {
    return []
  }
}

export async function fetchPrincipleBySlug(
  slug: string
): Promise<PrincipleWithSlug | null> {
  const all = await fetchAllPrinciples()
  return all.find((p) => p.slug === slug) ?? null
}

interface DbExample {
  scenario: string
  guidance: string
  basis: 'research' | 'practice'
  source: string | null
  situations: { id: string; label: string } | null
}

// Examples are optional content: a failure here must never break the page.
export async function fetchExamplesForPrinciple(
  principleId: string
): Promise<PrincipleExample[]> {
  const { data, error } = await supabase
    .from('principle_examples')
    .select('scenario, guidance, basis, source, situations(id, label)')
    .eq('principle_id', principleId)
    .order('sort')

  if (error || !data) return []

  return (data as unknown as DbExample[])
    .filter((e) => e.situations)
    .map((e) => ({
      situation: e.situations!,
      scenario: e.scenario,
      guidance: e.guidance,
      basis: e.basis,
      source: e.source,
    }))
}

const EMPTY_TAXONOMY: LibraryTaxonomy = { groups: [], situations: [], goals: [], facets: {} }

// Situations, goals and per-principle facets for the library index.
// Navigation is optional: if any of this fails, the index falls back to the plain grid.
export async function fetchLibraryTaxonomy(): Promise<LibraryTaxonomy> {
  const [groups, situations, goals, examples, principleGoals] = await Promise.all([
    supabase.from('situation_groups').select('id, label').order('sort'),
    supabase.from('situations').select('id, group_id, label, description').order('sort'),
    supabase.from('goals').select('id, label, description').order('sort'),
    supabase.from('principle_examples').select('principle_id, situation_id, scenario, guidance').order('sort').range(0, 1999),
    supabase.from('principle_goals').select('principle_id, goal_id').range(0, 1999),
  ])
  if (groups.error || situations.error || goals.error || examples.error || principleGoals.error) {
    return EMPTY_TAXONOMY
  }

  const facets: Record<string, PrincipleFacets> = {}
  const facet = (id: string) => (facets[id] ??= { situations: [], goals: [], text: '' })
  for (const e of examples.data) {
    const f = facet(e.principle_id)
    f.situations.push({ id: e.situation_id, scenario: e.scenario })
    f.text += ` ${e.scenario} ${e.guidance}`
  }
  for (const g of principleGoals.data) facet(g.principle_id).goals.push(g.goal_id)

  return {
    groups: groups.data,
    situations: situations.data.map((x) => ({
      id: x.id,
      groupId: x.group_id,
      label: x.label,
      description: x.description,
    })),
    goals: goals.data,
    facets,
  }
}
