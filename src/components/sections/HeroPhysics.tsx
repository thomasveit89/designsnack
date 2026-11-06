'use client'

import { useEffect, useRef } from 'react'
import Matter from 'matter-js'

// Art lives in public/hero/. Collision shapes are derived automatically from
// each image's silhouette, so swapping a file needs no code changes.
// `size` is the rendered length of the image's longest side in CSS px;
// the SVG's own aspect ratio is preserved.
const ITEMS: { src: string; size: number }[] = [
  { src: '/hero/taco.svg', size: 160 },
  { src: '/hero/hamburger.svg', size: 140 },
  { src: '/hero/pizza.svg', size: 140 },
  { src: '/hero/donut.svg', size: 125 },
  { src: '/hero/cookie.svg', size: 115 },
  { src: '/hero/coffee.svg', size: 140 },
  { src: '/hero/pencil.svg', size: 190 },
  { src: '/hero/pen.svg', size: 190 },
  { src: '/hero/brush.svg', size: 180 },
  { src: '/hero/ruler.svg', size: 170 },
  { src: '/hero/eraser.svg', size: 110 },
  { src: '/hero/color-palette.svg', size: 150 },
  { src: '/hero/donut.svg', size: 100 },
  { src: '/hero/cookie.svg', size: 95 },
]

// Source raster resolution (longest side) — SVGs are rendered once at this size, then
// downsampled per body, so they stay crisp in every browser (Safari included).
const SOURCE_PX = 512

type Vec = { x: number; y: number }
type Sprite = {
  body: Matter.Body
  image: HTMLCanvasElement // pre-rendered at w/h * dpr
  w: number
  h: number
  centre: Vec // centre of mass in local image coords (CSS px)
}

async function loadSvg(src: string): Promise<HTMLImageElement> {
  const text = await (await fetch(src)).text()
  // Force a large intrinsic size (keeping the aspect ratio) so the rasterised image is sharp
  const sized = text.replace(/<svg\b[^>]*>/, (tag) => {
    const vb = tag.match(/viewBox="[\d.\-]+[\s,]+[\d.\-]+[\s,]+([\d.]+)[\s,]+([\d.]+)"/)
    const w0 = parseFloat(vb?.[1] ?? tag.match(/\swidth="([\d.]+)/)?.[1] ?? '1')
    const h0 = parseFloat(vb?.[2] ?? tag.match(/\sheight="([\d.]+)/)?.[1] ?? '1')
    const k = SOURCE_PX / Math.max(w0, h0)
    return tag
      .replace(/\swidth="[^"]*"/, '')
      .replace(/\sheight="[^"]*"/, '')
      .replace('<svg', `<svg width="${Math.round(w0 * k)}" height="${Math.round(h0 * k)}"`)
  })
  const url = URL.createObjectURL(new Blob([sized], { type: 'image/svg+xml' }))
  try {
    const img = new Image()
    img.src = url
    await img.decode()
    return img
  } finally {
    URL.revokeObjectURL(url)
  }
}

// Rendered width/height for an image whose longest side should be `size`
function fit(img: HTMLImageElement, size: number) {
  const k = size / Math.max(img.naturalWidth, img.naturalHeight)
  return { w: Math.round(img.naturalWidth * k), h: Math.round(img.naturalHeight * k) }
}

function rasterise(img: HTMLImageElement, w: number, h: number) {
  const c = document.createElement('canvas')
  c.width = Math.round(w)
  c.height = Math.round(h)
  const g = c.getContext('2d', { willReadFrequently: true })!
  g.imageSmoothingQuality = 'high'
  g.drawImage(img, 0, 0, c.width, c.height)
  return { canvas: c, ctx: g }
}

const cross = (o: Vec, a: Vec, b: Vec) => (a.x - o.x) * (b.y - o.y) - (a.y - o.y) * (b.x - o.x)

// Convex hull of the image's opaque pixels, simplified to a handful of vertices.
// Convex keeps Matter.js happy without needing poly-decomp.
function silhouetteHull(img: HTMLImageElement, w: number, h: number): Vec[] | null {
  const { ctx } = rasterise(img, w, h)
  let data: Uint8ClampedArray
  try {
    data = ctx.getImageData(0, 0, w, h).data
  } catch {
    return null
  }

  // Leftmost + rightmost opaque pixel per row is enough to define a convex hull
  const pts: Vec[] = []
  for (let y = 0; y < h; y++) {
    let l = -1
    let r = -1
    for (let x = 0; x < w; x++) {
      if (data[(y * w + x) * 4 + 3] > 40) {
        if (l < 0) l = x
        r = x
      }
    }
    if (l >= 0) pts.push({ x: l, y }, { x: l, y: y + 1 }, { x: r + 1, y }, { x: r + 1, y: y + 1 })
  }
  if (pts.length < 3) return null

  // Monotone chain convex hull
  pts.sort((a, b) => a.x - b.x || a.y - b.y)
  const lower: Vec[] = []
  for (const p of pts) {
    while (lower.length >= 2 && cross(lower[lower.length - 2], lower[lower.length - 1], p) <= 0) lower.pop()
    lower.push(p)
  }
  const upper: Vec[] = []
  for (let i = pts.length - 1; i >= 0; i--) {
    const p = pts[i]
    while (upper.length >= 2 && cross(upper[upper.length - 2], upper[upper.length - 1], p) <= 0) upper.pop()
    upper.push(p)
  }
  const hull = [...lower.slice(0, -1), ...upper.slice(0, -1)]

  // Visvalingam simplification: drop the vertex that contributes least area
  // until the hull is small enough. Removing hull vertices keeps it convex.
  while (hull.length > 3) {
    let minI = 0
    let minA = Infinity
    for (let i = 0; i < hull.length; i++) {
      const a = Math.abs(cross(hull[(i - 1 + hull.length) % hull.length], hull[i], hull[(i + 1) % hull.length])) / 2
      if (a < minA) { minA = a; minI = i }
    }
    if (hull.length <= 20 && minA > 8) break
    hull.splice(minI, 1)
  }
  return hull
}

export function HeroPhysics() {
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const el = containerRef.current
    if (!el) return

    let cancelled = false
    let teardown = () => {}

    const uniqueSrcs = [...new Set(ITEMS.map((i) => i.src))]
    Promise.all(uniqueSrcs.map(loadSvg))
      .then((imgs) => {
        if (cancelled) return
        const images = new Map(uniqueSrcs.map((src, i) => [src, imgs[i]]))
        teardown = setup(el, images)
      })
      .catch((err) => console.error('[HeroPhysics] failed to load art', err))

    return () => {
      cancelled = true
      teardown()
    }
  }, [])

  return <div ref={containerRef} className="w-full h-full" />
}

function setup(el: HTMLDivElement, images: Map<string, HTMLImageElement>) {
  const W = el.clientWidth
  const H = el.clientHeight
  if (!W || !H) return () => {}

  // High-DPI canvas — we handle rendering ourselves so we can scale for devicePixelRatio.
  // Matter.js's built-in renderer ignores DPR which causes blurry shapes on retina screens.
  const dpr = window.devicePixelRatio || 1
  const canvas = document.createElement('canvas')
  canvas.width = W * dpr
  canvas.height = H * dpr
  canvas.style.display = 'block'
  canvas.style.width = `${W}px`
  canvas.style.height = `${H}px`
  el.appendChild(canvas)
  const ctx = canvas.getContext('2d')!

  // Physics engine — runner only, no Matter.js renderer
  const engine = Matter.Engine.create()
  const runner = Matter.Runner.create()

  // Floor sits at the hero's bottom edge or the fold, whichever is higher.
  // On shorter screens (e.g. laptops) the hero content pushes the section
  // taller than the viewport, which would otherwise drop the pile out of view.
  const heroTopInDoc = el.getBoundingClientRect().top + window.scrollY
  const floorY = Math.max(H * 0.5, Math.min(H, window.innerHeight - heroTopInDoc))

  // Walls — 500 px thick so fast-moving bodies can't tunnel through.
  // Each wall's inner face sits exactly on the canvas edge (floor: on floorY).
  const wallOpts = { isStatic: true }
  const walls = [
    Matter.Bodies.rectangle(W / 2,    floorY + 250,  W + 500, 500, wallOpts), // floor
    Matter.Bodies.rectangle(-250,     H / 2,    500, H + 500, wallOpts), // left
    Matter.Bodies.rectangle(W + 250,  H / 2,    500, H + 500, wallOpts), // right
  ]

  // Ceiling is added after bodies finish falling in, so it doesn't
  // block the spawn animation but prevents upward escape once settled.
  const ceilingTimer = setTimeout(() => {
    Matter.Composite.add(
      engine.world,
      Matter.Bodies.rectangle(W / 2, -250, W + 500, 500, wallOpts)
    )
  }, 3500)

  const bodyOpts = { restitution: 0.4, friction: 0.4, frictionAir: 0.012 }

  // Spawn x restricted to right half so initial pile appears on the right.
  // Walls are full-width so bodies travel anywhere once thrown.
  const spawnX = (halfSize: number) => {
    const range = Math.max(0, W / 2 - halfSize * 2 - 10)
    return W / 2 + halfSize + Math.random() * range
  }

  // Shuffle so the drop order differs per visit
  const items = [...ITEMS].sort(() => Math.random() - 0.5)

  const sprites: Sprite[] = items.map(({ src, size }, i) => {
    const img = images.get(src)!
    const position = { x: spawnX(size / 2), y: -(100 + i * 130 + Math.random() * 80) }
    const { w, h } = fit(img, size)
    const hull = silhouetteHull(img, w, h)

    let body: Matter.Body
    let centre: Vec
    if (hull) {
      const verts = Matter.Vertices.clockwiseSort(hull.map((p) => ({ ...p })))
      centre = Matter.Vertices.centre(verts)
      body = Matter.Body.create({ ...bodyOpts, position, vertices: verts })
    } else {
      // Fallback if the silhouette can't be read: approximate with a circle
      centre = { x: w / 2, y: h / 2 }
      body = Matter.Bodies.rectangle(position.x, position.y, w * 0.9, h * 0.9, bodyOpts)
    }
    Matter.Body.setAngle(body, (Math.random() - 0.5) * Math.PI)

    return { body, image: rasterise(img, w * dpr, h * dpr).canvas, w, h, centre }
  })

  const dynamicBodies = sprites.map((s) => s.body)

  // Mouse — canvas has no data-pixel-ratio so mouse.pixelRatio = 1 and
  // coordinates stay in CSS pixels, which matches physics coordinates directly.
  const mouse = Matter.Mouse.create(canvas)

  // Remove Matter.js's non-passive wheel listener so page can scroll normally
  const mouseAny = mouse as any
  canvas.removeEventListener('wheel', mouseAny.mousewheel)
  canvas.removeEventListener('mousewheel', mouseAny.mousewheel)
  canvas.removeEventListener('DOMMouseScroll', mouseAny.mousewheel)

  // Mirror mousemove and mouseup on window so dragging works across the
  // full page (not just inside the canvas boundary)
  const onWindowMouseMove = (e: MouseEvent) => {
    const rect = canvas.getBoundingClientRect()
    mouse.position.x = e.clientX - rect.left
    mouse.position.y = e.clientY - rect.top
    mouse.absolute.x = e.clientX
    mouse.absolute.y = e.clientY
  }
  const onWindowMouseUp = () => { mouse.button = -1 }
  window.addEventListener('mousemove', onWindowMouseMove)
  window.addEventListener('mouseup', onWindowMouseUp)

  const mouseConstraint = Matter.MouseConstraint.create(engine, {
    mouse,
    constraint: { stiffness: 0.2, render: { visible: false } },
  })

  // Cursor feedback
  Matter.Events.on(engine, 'afterUpdate', () => {
    const hit = Matter.Query.point(dynamicBodies, mouse.position)
    canvas.style.cursor = mouseConstraint.body
      ? 'grabbing'
      : hit.length > 0 ? 'grab' : 'default'
  })

  Matter.Composite.add(engine.world, [...walls, ...dynamicBodies, mouseConstraint])
  Matter.Runner.run(runner, engine)

  // Custom render loop — draw each sprite rotated around its body's centre of mass
  let rafId: number
  const draw = () => {
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    ctx.clearRect(0, 0, W, H)

    for (const { body, image, w, h, centre } of sprites) {
      ctx.save()
      ctx.translate(body.position.x, body.position.y)
      ctx.rotate(body.angle)
      ctx.drawImage(image, -centre.x, -centre.y, w, h)
      ctx.restore()
    }

    rafId = requestAnimationFrame(draw)
  }
  draw()

  return () => {
    clearTimeout(ceilingTimer)
    cancelAnimationFrame(rafId)
    window.removeEventListener('mousemove', onWindowMouseMove)
    window.removeEventListener('mouseup', onWindowMouseUp)
    Matter.Events.off(engine, 'afterUpdate')
    Matter.Runner.stop(runner)
    Matter.Engine.clear(engine)
    canvas.remove()
  }
}
