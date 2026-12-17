import { EVIDENCE, EVIDENCE_RATINGS, type EvidenceRating, type PrincipleEvidence } from '@/lib/principles-types'

/** One mark per rating, told apart by shape, so it never relies on color. */
export function EvidenceMark({ rating, className = '' }: { rating: EvidenceRating; className?: string }) {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true" className={`shrink-0 ${className}`}>
      <circle
        cx="7"
        cy="7"
        r="5.25"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeDasharray={rating === 'rule-of-thumb' ? '2.2 1.924' : undefined}
      />
      {rating === 'established' && <circle cx="7" cy="7" r="5.25" fill="currentColor" />}
      {rating === 'mixed' && <path d="M7 1.75a5.25 5.25 0 0 1 0 10.5z" fill="currentColor" />}
      {rating === 'limited' && <path d="M7 7V1.75A5.25 5.25 0 0 1 12.25 7z" fill="currentColor" />}
      {rating === 'contested' && <path d="M3.3 10.7l7.4-7.4" stroke="currentColor" strokeWidth="1.5" />}
    </svg>
  )
}

/** Small label for cards. */
export function EvidenceLabel({ rating }: { rating: EvidenceRating }) {
  return (
    <span className="inline-flex items-center gap-1.5 whitespace-nowrap text-[14px] font-medium text-white/55">
      <EvidenceMark rating={rating} />
      {EVIDENCE[rating].label}
    </span>
  )
}

/** Rating, the reason for it, and on request what all five ratings mean. */
export function EvidenceNote({ evidence }: { evidence: PrincipleEvidence }) {
  return (
    <div className="max-w-2xl">
      <p className="flex items-center gap-2 text-[16px] font-semibold text-white">
        <EvidenceMark rating={evidence.rating} />
        {EVIDENCE[evidence.rating].label}
      </p>
      <p className="mt-1.5 text-[16px] leading-[1.55] text-white/60">{evidence.why}</p>
      <details className="group mt-2">
        <summary className="inline-flex min-h-6 cursor-pointer list-none items-center gap-1.5 text-[14px] font-medium text-white/55 transition-colors hover:text-white [&::-webkit-details-marker]:hidden">
          What the ratings mean
          <svg
            width="12"
            height="12"
            viewBox="0 0 12 12"
            fill="none"
            aria-hidden="true"
            className="transition-transform group-open:rotate-90"
          >
            <path d="M4.5 2.5L8 6L4.5 9.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </summary>
        <p className="mt-3 text-[15px] leading-[1.5] text-white/60">
          The rating is about the research behind a principle, not about how useful it is.
        </p>
        <dl className="mt-3 space-y-2.5 text-[15px] leading-[1.5]">
          {EVIDENCE_RATINGS.map((r) => (
            <div key={r} className="grid gap-x-4 sm:grid-cols-[160px_minmax(0,1fr)]">
              <dt className="flex items-center gap-2 self-start font-semibold text-white/80">
                <EvidenceMark rating={r} />
                {EVIDENCE[r].label}
              </dt>
              <dd className="text-white/60 max-sm:pl-[22px]">{EVIDENCE[r].description}</dd>
            </div>
          ))}
        </dl>
      </details>
    </div>
  )
}
