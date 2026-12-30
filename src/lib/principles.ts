// Server-only: loads every text. Do not import this in client components.
// All content lives in src/data/laws.json. Edit that file to change or add a principle.
import content from '@/data/laws.json'
import type {
  Principle,
  PrincipleWithSlug,
  PrincipleType,
  PrincipleExample,
  LibraryTaxonomy,
  PrincipleFacets,
} from './principles-types'

export type { Principle, PrincipleWithSlug, PrincipleType, PrincipleExample, LibraryTaxonomy }
export { CATEGORIES, TYPE_LABELS } from './principles-types'
export type { CategoryKey } from './principles-types'

// ─── Content ─────────────────────────────────────────────────────────────────

interface LawsContent extends Omit<LibraryTaxonomy, 'facets'> {
  principles: (Principle & {
    goals: string[]
    examples: (Omit<PrincipleExample, 'situation'> & { situation: string })[]
  })[]
}

const { groups, situations, goals, principles } = content as LawsContent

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

// ─── Fetch functions ──────────────────────────────────────────────────────────

const allPrinciples = addSlugs(principles.map(({ goals: _goals, examples: _examples, ...p }) => p))

export async function fetchAllPrinciples(): Promise<PrincipleWithSlug[]> {
  return allPrinciples
}

export async function fetchPrincipleBySlug(
  slug: string
): Promise<PrincipleWithSlug | null> {
  return allPrinciples.find((p) => p.slug === slug) ?? null
}

export async function fetchExamplesForPrinciple(
  principleId: string
): Promise<PrincipleExample[]> {
  const examples = principles.find((p) => p.id === principleId)?.examples ?? []
  return examples.map((e) => {
    const situation = situations.find((s) => s.id === e.situation)
    if (!situation) throw new Error(`Unknown situation "${e.situation}" in laws.json`)
    return { ...e, situation: { id: situation.id, label: situation.label } }
  })
}

// Situations, goals and per-principle facets for the library index.
export async function fetchLibraryTaxonomy(): Promise<LibraryTaxonomy> {
  const facets: Record<string, PrincipleFacets> = {}
  for (const p of principles) {
    facets[p.id] = {
      situations: p.examples.map((e) => ({ id: e.situation, scenario: e.scenario })),
      goals: p.goals,
      text: p.examples.map((e) => ` ${e.scenario} ${e.guidance}`).join(''),
    }
  }
  return { groups, situations, goals, facets }
}
