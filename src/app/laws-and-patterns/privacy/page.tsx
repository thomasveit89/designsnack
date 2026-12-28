import type { Metadata } from 'next'
import Link from 'next/link'
import type { ReactNode } from 'react'

export const metadata: Metadata = {
  title: 'App Privacy — Laws & Patterns — DESIGNSNACK',
  description: 'The Laws & Patterns iPhone app collects no data.',
  alternates: { canonical: 'https://designsnack.ch/laws-and-patterns/privacy' },
}

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section>
      <h2 className="mb-3 text-[20px] font-bold text-white">{title}</h2>
      <div className="space-y-3 leading-[1.6] text-white/70">{children}</div>
    </section>
  )
}

const link = 'text-white underline decoration-white/25 underline-offset-4 transition-colors hover:decoration-white'

/** Linked from the iPhone app and its App Store page, so this address must keep working. */
export default function AppPrivacyPage() {
  return (
    <main className="min-h-screen bg-[#06080E] px-5 py-16 text-white md:px-10 md:py-24 lg:px-[84px] lg:py-[120px]">
      <div className="max-w-[640px]">
        <Link
          href="/laws-and-patterns"
          className="mb-16 inline-flex items-center gap-2 text-sm font-medium text-white/60 transition-colors hover:text-white"
        >
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
            <path d="M10 3L5 8l5 5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          Laws & Patterns
        </Link>

        <h1
          className="mb-4 font-black"
          style={{ fontSize: 'clamp(32px, 4.5vw, 56px)', letterSpacing: '-0.03em', lineHeight: 1.1 }}
        >
          App Privacy
        </h1>
        <p className="mb-14 text-[20px] font-medium leading-[1.5] text-white/80">
          The Laws & Patterns iPhone app collects no data about you.
        </p>

        <div className="space-y-10 text-[17px]">
          <Section title="What the app stores">
            <p>
              Only the principles you save. They stay on your iPhone and are never sent to us. They may be part of your
              own iPhone backup. Deleting the app removes them from your iPhone.
            </p>
          </Section>

          <Section title="What the app doesn’t do">
            <p>There is no account, no tracking, no analytics and no advertising. The app works fully offline.</p>
          </Section>

          <Section title="When you leave the app">
            <p>
              Links to this website, to sources, to the App Store or to your email app open outside the app. There, the
              privacy rules of that service apply. If you email us, we use your address only to reply.
            </p>
          </Section>

          <Section title="What Apple may share">
            <p>
              If you allow it in your iPhone settings, Apple gives developers crash reports and usage statistics that
              don’t identify you.
            </p>
          </Section>

          <Section title="Older versions">
            <p>
              Versions before 2.0 load their texts and quiz questions from our server. As with any internet connection,
              the server receives your IP address. Purchases in those versions are handled by Apple.
            </p>
          </Section>

          <Section title="Contact">
            <p>
              DESIGNSNACK GmbH, Bankstrasse 2, 8590 Romanshorn, Switzerland
              <br />
              <a href="mailto:hi@designsnack.ch" className={link}>
                hi@designsnack.ch
              </a>
            </p>
          </Section>
        </div>

        <p className="mt-14 border-t border-white/10 pt-6 text-[15px] text-white/50">Last updated: December 28, 2026</p>
      </div>
    </main>
  )
}
