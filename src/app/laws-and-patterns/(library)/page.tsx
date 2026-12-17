import type { Metadata } from 'next'
import Link from 'next/link'
import { Suspense } from 'react'
import { fetchAllPrinciplesSafe, fetchLibraryTaxonomy } from '@/lib/principles'
import { PrinciplesLibrary, PrinciplesLibraryFallback } from '@/components/laws/PrinciplesLibrary'

export const metadata: Metadata = {
  title: 'Laws & Patterns — DESIGNSNACK',
  description:
    'A reference tool for UX designers, PMs, and developers. 100+ UX laws, cognitive biases, and design heuristics.',
  openGraph: {
    title: 'Laws & Patterns — DESIGNSNACK',
    description:
      'A reference tool for UX designers, PMs, and developers. 100+ UX laws, cognitive biases, and design heuristics.',
    url: 'https://designsnack.ch/laws-and-patterns',
    images: [{ url: '/api/og/laws?v=1', width: 1200, height: 630, alt: 'Laws & Patterns' }],
  },
  alternates: {
    canonical: 'https://designsnack.ch/laws-and-patterns',
  },
}

export default async function LawsAndPatternsPage() {
  const [principles, taxonomy] = await Promise.all([fetchAllPrinciplesSafe(), fetchLibraryTaxonomy()])

  return (
    <div className="min-h-screen bg-[#06080E] text-white font-sans">
      {/* Logo nav */}
      <div className="px-5 py-6 md:px-10 md:py-8 lg:px-[84px] lg:py-[52px]">
        <Link href="/" className="block">
          <img
            src="/assets/designsnack-logo.svg"
            alt="DESIGNSNACK"
            className="h-[14px] md:h-[18px] w-auto"
          />
        </Link>
      </div>

      {/* Hero: compact, so filters and the first results fit in the first screen */}
      <section className="px-5 pt-4 pb-10 md:px-10 md:pt-6 md:pb-12 lg:px-[84px] lg:pb-14">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <h1
              className="font-black text-white leading-[0.9] mb-4"
              style={{ fontSize: 'clamp(40px, 5vw, 72px)', letterSpacing: '-0.045em' }}
            >
              Laws & Patterns
            </h1>
            <p className="font-medium text-white/55 leading-[1.5] max-w-2xl text-[18px] md:text-[20px]">
              100+ UX laws, cognitive biases and heuristics, organized by the situation you&rsquo;re in.
            </p>
          </div>

          {/* iOS App CTA */}
          <a
            href="https://apps.apple.com/us/app/designsnack-laws-patterns/id6754067995"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center gap-2.5 self-start px-4 py-2.5 rounded-xl bg-white/[0.07] border border-white/10 text-white/80 text-[16px] font-semibold hover:bg-white/[0.12] hover:text-white transition-all md:self-auto"
          >
            <svg className="w-[18px] h-[18px]" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M17.05 20.28c-.98.95-2.05.8-3.08.35-1.09-.46-2.09-.48-3.24 0-1.44.62-2.2.44-3.06-.35C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.8 1.18-.24 2.31-.93 3.57-.84 1.51.12 2.65.72 3.4 1.8-3.12 1.87-2.38 5.98.48 7.13-.57 1.5-1.31 2.99-2.54 4.09l.01-.01zM12.03 7.25c-.15-2.23 1.66-4.07 3.74-4.25.29 2.58-2.34 4.5-3.74 4.25z" />
            </svg>
            Get the iOS app
          </a>
        </div>
      </section>

      {/* Principles grid */}
      <section className="px-5 pb-24 md:px-10 md:pb-32 lg:px-[84px] lg:pb-40">
        <Suspense fallback={<PrinciplesLibraryFallback principles={principles} />}>
          <PrinciplesLibrary principles={principles} taxonomy={taxonomy} />
        </Suspense>
      </section>
    </div>
  )
}
