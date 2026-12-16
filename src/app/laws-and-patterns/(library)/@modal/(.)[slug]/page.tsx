import { notFound } from 'next/navigation'
import { fetchAllPrinciples, fetchAllPrinciplesSafe, fetchExamplesForPrinciple } from '@/lib/principles'
import { PrincipleModal } from '@/components/laws/PrincipleModal'

// A principle opened from the library: same URL as the full page, shown over the list.
// Direct visits and reloads skip this and render app/laws-and-patterns/[slug].
export async function generateStaticParams() {
  const principles = await fetchAllPrinciplesSafe()
  return principles.map((p) => ({ slug: p.slug }))
}

export default async function PrincipleModalPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const principles = await fetchAllPrinciples()
  const principle = principles.find((p) => p.slug === slug)
  if (!principle) notFound()
  const examples = await fetchExamplesForPrinciple(principle.id)

  return <PrincipleModal principle={principle} examples={examples} allSlugs={principles.map((p) => p.slug)} />
}
