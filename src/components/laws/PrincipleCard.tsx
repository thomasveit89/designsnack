import Link from 'next/link'
import type { PrincipleWithSlug, PrincipleType } from '@/lib/principles-types'
import { TYPE_LABELS } from '@/lib/principles-types'
import { EvidenceLabel } from './EvidenceLabel'
import { PrincipleArt } from './PrincipleArt'

function typeBadge(type: PrincipleType) {
  switch (type) {
    case 'ux_law':
      return 'bg-sky-950/60 text-sky-400 border-sky-800/40'
    case 'cognitive_bias':
      return 'bg-purple-950/60 text-purple-400 border-purple-800/40'
    case 'heuristic':
      return 'bg-emerald-950/60 text-emerald-400 border-emerald-800/40'
  }
}

export function PrincipleCard({
  principle,
  context,
  keepScroll = false,
}: {
  principle: PrincipleWithSlug
  /** Opening from the library shows a modal over the list, so the list must not jump to the top. */
  keepScroll?: boolean
  /** Shown instead of the one-liner, e.g. the principle's scenario for the selected situation. */
  context?: string
}) {
  return (
    <Link
      href={`/laws-and-patterns/${principle.slug}${context ? '#in-practice' : ''}`}
      scroll={!keepScroll}
      className="group flex h-full flex-col rounded-xl border border-white/8 bg-white/[0.025] hover:bg-white/[0.05] hover:border-white/15 transition-all duration-200 overflow-hidden"
    >
      {/* Generative art thumbnail */}
      <div className="relative w-full aspect-[8/5] overflow-hidden">
        <PrincipleArt
          slug={principle.slug}
          category={principle.category}
          className="w-full h-full"
          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
        />
      </div>

      <div className="flex flex-col gap-4 p-6">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
          <span
            className={`inline-block px-2.5 py-1 text-[14px] font-semibold uppercase tracking-[0.12em] rounded-full border ${typeBadge(principle.type)}`}
          >
            {TYPE_LABELS[principle.type]}
          </span>
          {principle.evidence && <EvidenceLabel rating={principle.evidence.rating} />}
        </div>

        <div>
          <h3 className="font-extrabold text-[18px] text-white leading-snug mb-2 group-hover:text-steel-mist transition-colors">
            {principle.title}
          </h3>
          <p className="text-white/50 leading-[1.55] text-[18px]">
            {context ?? principle.oneLiner}
          </p>
        </div>
      </div>
    </Link>
  )
}
