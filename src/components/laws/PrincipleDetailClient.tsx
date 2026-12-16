'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import type { PrincipleWithSlug, PrincipleExample } from '@/lib/principles-types'
import { PrincipleArticle } from './PrincipleArticle'
import { PrincipleCard } from './PrincipleCard'

const ease = [0.22, 1, 0.36, 1] as const

const fadeInView = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-40px' },
  transition: { duration: 0.5, ease },
}

export function PrincipleDetailClient({
  principle,
  examples = [],
  nextPrinciple,
  similarPrinciples,
}: {
  examples?: PrincipleExample[]
  principle: PrincipleWithSlug
  nextPrinciple: PrincipleWithSlug | null
  similarPrinciples: PrincipleWithSlug[]
}) {
  return (
    <div className="min-h-screen bg-[#06080E] text-white font-sans">
      {/* Back nav */}
      <div className="px-5 py-6 md:px-10 md:py-8 lg:px-[84px] lg:py-[52px]">
        <Link
          href="/laws-and-patterns"
          className="inline-flex items-center gap-2 text-[13px] font-semibold uppercase tracking-[0.12em] text-steel-mist hover:text-white transition-colors"
        >
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
            <path d="M9 11L5 7L9 3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          Laws & Patterns
        </Link>
      </div>

      <div className="px-5 pb-24 md:px-10 md:pb-32 lg:px-[84px] lg:pb-40">
        <div className="max-w-[1240px]">
          <PrincipleArticle principle={principle} examples={examples} />

        {/* Similar principles */}
        {similarPrinciples.length > 0 && (
          <motion.section {...fadeInView} className="pt-16 pb-16 md:pt-20">
            <h2 className="text-[13px] font-semibold uppercase tracking-[0.12em] text-steel-mist mb-8">
              Similar principles
            </h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {similarPrinciples.map((p) => (
                <PrincipleCard key={p.slug} principle={p} />
              ))}
            </div>
          </motion.section>
        )}

        {/* iOS App CTA */}
        <motion.div {...fadeInView} className="pt-8 border-t border-white/8">
          <p className="text-white/40 text-[17px] mb-5">Have this and 100+ more in your pocket.</p>
          <a
            href="https://apps.apple.com/us/app/designsnack-laws-patterns/id6754067995"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 px-6 py-3.5 rounded-full border border-white/15 text-white/70 text-[15px] font-semibold hover:border-white/30 hover:text-white transition-colors"
          >
            <svg className="w-[18px] h-[18px]" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M17.05 20.28c-.98.95-2.05.8-3.08.35-1.09-.46-2.09-.48-3.24 0-1.44.62-2.2.44-3.06-.35C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.8 1.18-.24 2.31-.93 3.57-.84 1.51.12 2.65.72 3.4 1.8-3.12 1.87-2.38 5.98.48 7.13-.57 1.5-1.31 2.99-2.54 4.09l.01-.01zM12.03 7.25c-.15-2.23 1.66-4.07 3.74-4.25.29 2.58-2.34 4.5-3.74 4.25z" />
            </svg>
            Download on the App Store
          </a>
        </motion.div>
        </div>
      </div>

      {/* Next principle */}
      {nextPrinciple && (
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.6 }}
          className="border-t border-white/8"
        >
          <Link
            href={`/laws-and-patterns/${nextPrinciple.slug}`}
            className="group flex flex-col md:flex-row md:items-center md:justify-between gap-4 px-5 py-12 md:px-10 md:py-16 lg:px-[84px] lg:py-20 hover:bg-white/[0.02] transition-colors"
          >
            <div>
              <span className="block text-[11px] font-semibold uppercase tracking-[0.12em] text-steel-mist mb-2">
                Next principle
              </span>
              <span
                className="font-black text-white group-hover:text-steel-mist transition-colors leading-tight block"
                style={{ fontSize: 'clamp(28px, 5vw, 72px)', letterSpacing: '-0.03em' }}
              >
                {nextPrinciple.title}
              </span>
            </div>
            <span className="text-steel-mist text-[32px] md:text-[48px] group-hover:translate-x-2 transition-transform inline-block">
              →
            </span>
          </Link>
        </motion.div>
      )}
    </div>
  )
}
