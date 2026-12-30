export type CaseStudy = {
  slug: string
  title: string
  oneLiner: string
  meta: {
    role: string
    duration: string
    year: string
    type: string
  }
  heroImage?: string | null
  heroVideo?: string | null
  tools?: string[]
  url?: string
  urlLabel?: string
  nextSlug: string
}

export const caseStudies: CaseStudy[] = [
  {
    slug: 'finnova',
    title: 'Core Banking Platform',
    oneLiner:
      "Embedded as senior UX designer on a large-scale initiative at one of Switzerland's leading core banking platforms. Extended four times.",
    meta: {
      role: 'Senior UX Designer',
      duration: 'Since April 2025',
      year: '2025–present',
      type: 'Embedded',
    },
    heroImage: '/assets/work/finnova/finnova.webp',
    tools: ['Figma', 'Design System', 'Jira', 'Confluence'],
    nextSlug: 'plan',
  },
  {
    slug: 'plan',
    title: 'Plan',
    oneLiner:
      'Shift planning for Swiss nursing homes, with an auto-planner that knows Swiss labour law. Designed, built, and running in a pilot.',
    meta: {
      role: 'Design Engineer',
      duration: 'Since August 2026',
      year: '2026',
      type: 'Product · with Rexpert',
    },
    heroImage: '/assets/work/plan/plan-schedule.jpg',
    tools: ['Next.js', 'TypeScript', 'Tailwind CSS', 'shadcn/ui', 'Prisma', 'Supabase', 'Python', 'OR-Tools', 'Vercel', 'Claude Code'],
    nextSlug: 'laws-and-patterns',
  },
  {
    slug: 'laws-and-patterns',
    title: 'Laws & Patterns',
    oneLiner:
      'A reference tool for 110 UX laws, cognitive biases, and design heuristics – native iPhone app and web.',
    meta: {
      role: 'Designer + Developer',
      duration: '4 months',
      year: '2025–26',
      type: 'Self-initiated',
    },
    heroImage: '/assets/work/laws-and-patterns/laws-and-patterns.webp',
    tools: ['Figma', 'SwiftUI', 'Next.js', 'Custom CLI', 'Supabase', 'Vercel', 'Claude Code', 'Grok Imagine', 'HyperFrames'],
    url: 'https://apps.apple.com/ch/app/designsnack-laws-patterns/id6754067995',
    urlLabel: 'App Store',
    nextSlug: 'amboss',
  },
  {
    slug: 'amboss',
    title: 'AMBOSS Immobilien',
    oneLiner:
      'A premium website for a Swiss real estate firm – dark, gold-accented, fully CMS-driven, and built to convert.',
    meta: {
      role: 'Design Engineer',
      duration: '1 month',
      year: '2026',
      type: 'Client work',
    },
    heroImage: '/assets/work/amboss/amboss-immobilien.webp',
    tools: ['Figma', 'Next.js', 'Tailwind CSS', 'Framer Motion', 'Sanity', 'Web3Forms', 'Vercel'],
    url: 'https://www.amboss-immo.ch',
    urlLabel: 'Visit site',
    nextSlug: 'joyo',
  },
  {
    slug: 'joyo',
    title: 'Joyo',
    oneLiner:
      'An AI-powered platform for interactive gift experiences. Designed, built and run in production, then shut down.',
    meta: {
      role: 'Design Engineer',
      duration: '6 months',
      year: '2025–26',
      type: 'Self-initiated · shut down 2026',
    },
    heroImage: '/assets/work/joyo/joyo.webp',
    heroVideo: '/assets/work/joyo/joyo-product-video.mp4',
    tools: ['Figma', 'Next.js', 'Shadcn', 'Tailwind CSS', 'Supabase', 'Claude Code', 'Anthropic API', 'Unsplash API', 'Google OAuth', 'Vercel'],
    nextSlug: 'finnova',
  },
]

export function getCaseStudy(slug: string): CaseStudy | undefined {
  return caseStudies.find((cs) => cs.slug === slug)
}
