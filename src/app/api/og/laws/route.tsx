import { ImageResponse } from 'next/og'
import { urbanistFonts } from '@/lib/og-fonts'

export const runtime = 'edge'

// A spread of recognizable principles for the library's share preview.
const SAMPLE = ['hicks-law', 'von-restorff-effect', 'fittss-law', 'anchoring-bias', 'law-of-proximity', 'loss-aversion']

export async function GET(req: Request) {
  const fonts = await urbanistFonts()
  const src = (slug: string) => new URL(`/assets/laws-og/${slug}.jpg`, req.url).toString()

  return new ImageResponse(
    (
      <div
        style={{
          width: '1200px',
          height: '630px',
          display: 'flex',
          alignItems: 'center',
          gap: '56px',
          padding: '0 64px',
          background: '#06080E',
          fontFamily: 'Urbanist',
        }}
      >
        {/* Text */}
        <div style={{ display: 'flex', flexDirection: 'column', flex: 1, minWidth: 0 }}>
          <div
            style={{
              fontSize: '18px',
              fontWeight: 800,
              letterSpacing: '0.14em',
              textTransform: 'uppercase',
              color: '#768B9B',
              marginBottom: '28px',
            }}
          >
            DESIGNSNACK
          </div>
          <div style={{ fontSize: '76px', fontWeight: 800, lineHeight: 0.95, letterSpacing: '-0.04em', color: '#ffffff', marginBottom: '28px' }}>
            Laws &amp; Patterns
          </div>
          <div style={{ fontSize: '28px', fontWeight: 500, color: 'rgba(255,255,255,0.6)', lineHeight: 1.35 }}>
            100+ UX laws, cognitive biases and heuristics, organized by the situation you&rsquo;re in.
          </div>
        </div>

        {/* Image grid */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '14px', width: '594px' }}>
          {SAMPLE.map((slug) => (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              key={slug}
              src={src(slug)}
              width="188"
              height="125"
              style={{ width: '188px', height: '125px', borderRadius: '12px', objectFit: 'cover' }}
              alt=""
            />
          ))}
        </div>
      </div>
    ),
    { width: 1200, height: 630, fonts },
  )
}
