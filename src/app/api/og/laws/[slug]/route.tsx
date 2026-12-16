import { ImageResponse } from 'next/og'
import { fetchPrincipleBySlug } from '@/lib/principles'
import { artToSvgString } from '@/lib/generative-art'
import { LAW_IMAGE_SLUGS } from '@/data/law-images'

export const runtime = 'edge'

// Urbanist, the site's typeface. The OG renderer needs the raw font file (not woff2), which Google
// Fonts serves when asked without a browser user agent. Cached per instance.
const fontCache = new Map<number, Promise<ArrayBuffer | null>>()
function urbanist(weight: number) {
  if (!fontCache.has(weight)) {
    fontCache.set(
      weight,
      (async () => {
        try {
          const css = await (await fetch(`https://fonts.googleapis.com/css2?family=Urbanist:wght@${weight}`)).text()
          const url = css.match(/src: url\((.+?)\) format\('(?:opentype|truetype)'\)/)?.[1]
          return url ? await (await fetch(url)).arrayBuffer() : null
        } catch {
          return null
        }
      })(),
    )
  }
  return fontCache.get(weight)!
}

export async function GET(req: Request, { params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const principle = await fetchPrincipleBySlug(slug)

  if (!principle) {
    return new Response('Not found', { status: 404 })
  }

  // The principle's own image (JPG copy, since the renderer can't read webp); old generated art as fallback.
  const imageSrc = LAW_IMAGE_SLUGS.has(slug)
    ? new URL(`/assets/laws-og/${slug}.jpg`, req.url).toString()
    : `data:image/svg+xml;charset=utf-8,${encodeURIComponent(artToSvgString(slug, principle.category))}`

  const [bold, medium] = await Promise.all([urbanist(800), urbanist(500)])
  const fonts = [
    ...(bold ? [{ name: 'Urbanist', data: bold, weight: 800 as const, style: 'normal' as const }] : []),
    ...(medium ? [{ name: 'Urbanist', data: medium, weight: 500 as const, style: 'normal' as const }] : []),
  ]

  // Long titles step down so they stay within three lines.
  const titleSize = principle.title.length > 28 ? 50 : principle.title.length > 16 ? 60 : 72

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
            Laws &amp; Patterns
          </div>
          <div
            style={{
              fontSize: `${titleSize}px`,
              fontWeight: 800,
              lineHeight: 0.95,
              letterSpacing: '-0.035em',
              color: '#ffffff',
              marginBottom: '24px',
            }}
          >
            {principle.title}
          </div>
          <div style={{ fontSize: '26px', fontWeight: 500, color: 'rgba(255,255,255,0.6)', lineHeight: 1.35 }}>
            {principle.oneLiner}
          </div>
          <div style={{ fontSize: '20px', fontWeight: 800, letterSpacing: '0.04em', color: '#ffffff', marginTop: '48px' }}>
            DESIGNSNACK
          </div>
        </div>

        {/* Image, shown whole */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={imageSrc}
          width="630"
          height="420"
          style={{ width: '630px', height: '420px', borderRadius: '20px', objectFit: 'cover' }}
          alt=""
        />
      </div>
    ),
    { width: 1200, height: 630, fonts },
  )
}
