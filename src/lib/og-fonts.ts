// Urbanist, the site's typeface, for OG images. The renderer needs the raw font file (not woff2),
// which Google Fonts serves when asked without a browser user agent. Cached per instance; a failed
// fetch falls back to the renderer's default font instead of breaking the image.
const cache = new Map<number, Promise<ArrayBuffer | null>>()

function load(weight: number) {
  if (!cache.has(weight)) {
    cache.set(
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
  return cache.get(weight)!
}

export async function urbanistFonts() {
  const [bold, medium] = await Promise.all([load(800), load(500)])
  return [
    ...(bold ? [{ name: 'Urbanist', data: bold, weight: 800 as const, style: 'normal' as const }] : []),
    ...(medium ? [{ name: 'Urbanist', data: medium, weight: 500 as const, style: 'normal' as const }] : []),
  ]
}
