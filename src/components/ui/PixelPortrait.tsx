'use client'

import { useEffect, useRef, useState } from 'react'

/**
 * Portrait photo that breaks into blocks and resolves into a pixel-art sprite.
 * Everything is drawn on one canvas at the sprite's native resolution.
 *
 * Sprite sheet (tommy-pixel.png): three 199x241 frames (rest, blink, brows up)
 * followed by eight 17x17 football frames along the top. Below the ball: 24 plane
 * views (34x26, four per row), then four 47x4 eye strips looking left to right.
 */
const W = 199
const H = 241
const HEADROOM = 80 // rows above the photo, where the ball flies
const SIDE = 10 // columns either side of the photo; stays inside the mobile page padding
const BALL = 17
const REST = 0
const BLINK = 1
const BROWS = 2

const HEAD_X = 93 // centre of the cap
const HEAD_Y = 2 // top of the cap
const CUT = 165 // sweater row where the moving upper body meets the still part

const BLOCKS = [2, 3, 5, 7]
const LIVE = BLOCKS.length * 2 + 1 // 0 = photo, 1..8 = blocks, 9 = sprite
const STEP_MS = 50
const BOUNCE_MS = 950
const DRIFT = [0, 4, -3, 2, -4, 3]
const STEEL = '#768B9B'
const FOAM = '#e4ebef'

// Surfing: water rows are measured from the top of the photo, so a larger level is lower.
const CHEST = 166
const GLIDE = 206
const DRAINED = H + 8
const LIFT = -12 // how far the body rises when the foil takes off
const DRAIN_MS = 600
const TOUCH_EVERY = 7000
const WATER = { foam: [228, 235, 239], light: [118, 139, 155], mid: [70, 92, 109], deep: [42, 58, 72] }

// Travelling: the plane circles the head. Angle 0 is on the right, a quarter turn is behind.
const PLANE = { w: 34, h: 26, views: 24 }
const ORBIT = { y: 62, rx: 86, ry: 45, ms: 5200 }
const TRAIL = 3.9 // length of the dashed route, in radians
const DASH = 0.15
const EYES = { x: 72, y: 50, w: 47, h: 4, sheetY: 180 }
const REST_EYES = -1

export type PortraitActivity = 'football' | 'surf' | 'travel'

type Spark = {
  x: number
  y: number
  vx: number
  vy: number
  gravity: number
  born: number
  life: number
  color: string
}
type Surf = { start: number; end: number | null; level: number; dy: number; lean: number; touches: number }

const clamp01 = (v: number) => Math.min(1, Math.max(0, v))
const mix = (a: number, b: number, v: number) => a + (b - a) * v
const smooth = (v: number) => {
  const c = clamp01(v)
  return c * c * (3 - 2 * c)
}
/** Stable pseudo-random value in 0..1 for a pixel. */
const hash = (x: number, y: number) => {
  const v = Math.sin(x * 127.1 + y * 311.7) * 43758.5453
  return v - Math.floor(v)
}

function makeCanvas(w: number, h: number) {
  const canvas = document.createElement('canvas')
  canvas.width = w
  canvas.height = h
  return { canvas, ctx: canvas.getContext('2d', { willReadFrequently: true })! }
}

/** Averages the source into n×n blocks with hard, fully opaque edges. */
function mosaic(src: ImageData, n: number) {
  const { canvas, ctx } = makeCanvas(W, H)
  const { data } = src
  for (let by = 0; by < H; by += n) {
    for (let bx = 0; bx < W; bx += n) {
      let r = 0, g = 0, b = 0, opaque = 0, total = 0
      for (let y = by; y < Math.min(H, by + n); y++) {
        for (let x = bx; x < Math.min(W, bx + n); x++) {
          const i = (y * W + x) * 4
          total++
          if (data[i + 3] < 128) continue
          r += data[i]
          g += data[i + 1]
          b += data[i + 2]
          opaque++
        }
      }
      if (opaque < total / 2) continue
      ctx.fillStyle = `rgb(${r / opaque}, ${g / opaque}, ${b / opaque})`
      ctx.fillRect(bx, by, n, n)
    }
  }
  return canvas
}

function loadImage(src: string) {
  const img = new Image()
  img.src = src
  return img.decode().then(() => img)
}

interface PixelPortraitProps {
  src: string
  alt: string
  /** What pixel Tommy is doing; without one he just idles on hover. */
  activity?: PortraitActivity | null
  /** Called when the portrait scrolls out of view. */
  onLeaveView?: () => void
}

export function PixelPortrait({ src, alt, activity = null, onLeaveView }: PixelPortraitProps) {
  const rootRef = useRef<HTMLDivElement>(null)
  const imgRef = useRef<HTMLImageElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const pointerType = useRef('mouse')
  const [hovered, setHovered] = useState(false)
  const [pinned, setPinned] = useState(false)

  const active = hovered || pinned || activity !== null
  const wanted = useRef({ active, activity })
  const wake = useRef<() => void>(() => {})
  const raiseBrows = useRef<() => void>(() => {})
  const leaveView = useRef(onLeaveView)

  useEffect(() => {
    leaveView.current = onLeaveView
  }, [onLeaveView])

  // A short linger on the way out keeps quick mouse passes from flickering.
  useEffect(() => {
    if (active) {
      wanted.current = { active, activity }
      wake.current()
      return
    }
    const id = setTimeout(() => {
      wanted.current = { active: false, activity: null }
      wake.current()
    }, 250)
    return () => clearTimeout(id)
  }, [active, activity])

  useEffect(() => {
    const root = rootRef.current
    const img = imgRef.current
    const ctx = canvasRef.current?.getContext('2d')
    if (!root || !img || !ctx) return

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)')
    const narrow = window.matchMedia('(max-width: 1023px)')

    let disposed = false
    let loading = false
    let sheet: HTMLImageElement | null = null
    let blocks: HTMLCanvasElement[] = []
    let raf = 0
    let step = 0
    let lastStep = 0
    let nextBlink = 0
    let browsUntil = 0
    let nextBrows = 0
    let ballStart: number | null = null
    let ballAt = { x: 0, y: 0 }
    let bounces = 0
    let sparks: Spark[] = []
    let surf: Surf | null = null
    let looks: HTMLCanvasElement | null = null // rest frame with each eye direction
    let flight: number | null = null // start time
    let planeAt = { x: 0, y: 0 }
    let flow = 0 // distance the water has streamed past
    let lastNow = 0
    let nextSpray = 0
    const water = makeCanvas(W + SIDE * 2, H)

    const burst = (x: number, y: number, now: number, count: number) => {
      for (let i = 0; i < count; i++) {
        const a = (i / count) * Math.PI * 2 + 0.4
        const vx = Math.cos(a) * 45
        const vy = Math.sin(a) * 45
        sparks.push({ x: x + vx * 0.12, y: y + vy * 0.12, vx, vy, gravity: 0, born: now, life: 280, color: STEEL })
      }
    }

    const spray = (x: number, y: number, now: number, count: number, power: number, spread: number) => {
      for (let i = 0; i < count; i++) {
        sparks.push({
          x: x + (Math.random() - 0.5) * spread,
          y,
          vx: (Math.random() - 0.5) * power,
          vy: -power * (0.5 + Math.random() * 0.6),
          gravity: 260,
          born: now,
          life: 450 + Math.random() * 350,
          color: Math.random() < 0.55 ? FOAM : STEEL,
        })
      }
    }

    const load = async () => {
      if (loading) return
      loading = true
      try {
        const [photo, sprites] = await Promise.all([
          loadImage(src),
          loadImage('/assets/tommy-pixel.png'),
        ])
        if (disposed) return
        const { ctx: scratch } = makeCanvas(W, H)
        scratch.imageSmoothingQuality = 'high'
        scratch.drawImage(photo, 0, 0, W, H)
        const photoData = scratch.getImageData(0, 0, W, H)
        scratch.clearRect(0, 0, W, H)
        scratch.drawImage(sprites, 0, 0, W, H, 0, 0, W, H)
        const spriteData = scratch.getImageData(0, 0, W, H)
        blocks = [
          ...BLOCKS.map((n) => mosaic(photoData, n)),
          ...[...BLOCKS].reverse().map((n) => mosaic(spriteData, n)),
        ]
        const eyes = makeCanvas(W * 4, H)
        for (let i = 0; i < 4; i++) {
          eyes.ctx.drawImage(sprites, 0, 0, W, H, i * W, 0, W, H)
          eyes.ctx.drawImage(
            sprites, W * 3, EYES.sheetY + i * EYES.h, EYES.w, EYES.h,
            i * W + EYES.x, EYES.y, EYES.w, EYES.h,
          )
        }
        looks = eyes.canvas
        sheet = sprites
        wake.current()
      } catch {
        loading = false // the photo simply stays; retried on the next hover
      }
    }

    const drawBody = (frame: number, dy: number) => {
      const sx = frame * W
      // Overlap the still part when stretching up so no gap opens at the cut.
      const top = CUT + Math.min(0, dy)
      ctx.drawImage(sheet!, sx, top, W, H - top, 0, HEADROOM + top, W, H - top)
      ctx.drawImage(sheet!, sx, 0, W, CUT - Math.max(0, dy), 0, HEADROOM + dy, W, CUT - Math.max(0, dy))
    }

    const drawBall = (x: number, y: number, frame: number) => {
      ctx.drawImage(
        sheet!, W * 3 + frame * BALL, 0, BALL, BALL,
        Math.round(x - BALL / 2), Math.round(HEADROOM + y - BALL / 2), BALL, BALL,
      )
    }

    /** Leans the body by shifting rows sideways, pivoting at the bottom. */
    const drawLeaning = (frame: number, dy: number, lean: number, eyes = REST_EYES) => {
      const source = eyes === REST_EYES ? sheet! : looks!
      const column = eyes === REST_EYES ? frame : eyes
      let from = 0
      const shift = (y: number) => Math.round(lean * 19 * (1 - y / H))
      for (let y = 1; y <= H; y++) {
        if (y < H && shift(y) === shift(from)) continue
        ctx.drawImage(source, column * W, from, W, y - from, shift(from), HEADROOM + dy + from, W, y - from)
        from = y
      }
    }

    const orbitPoint = (angle: number) => ({
      x: HEAD_X + Math.cos(angle) * ORBIT.rx,
      y: ORBIT.y - Math.sin(angle) * ORBIT.ry,
    })

    /** Draws the half of the route that is behind (or in front of) the head. */
    const drawRoute = (angle: number, travelled: number, behind: boolean) => {
      ctx.fillStyle = STEEL
      const length = Math.min(TRAIL, travelled)
      for (let i = Math.ceil((angle + 0.3) / DASH); i * DASH < angle + length; i++) {
        const a = i * DASH
        if (Math.sin(a) > 0 !== behind) continue
        // the oldest dashes shrink before they vanish
        const size = a - angle > TRAIL - 0.9 ? 1 : 2
        const p = orbitPoint(a)
        ctx.fillRect(Math.round(p.x), Math.round(HEADROOM + p.y), size, size)
      }
    }

    const drawPlane = (angle: number) => {
      const turn = Math.PI * 2
      const view = Math.round((((angle % turn) + turn) % turn) / turn * PLANE.views) % PLANE.views
      const p = orbitPoint(angle)
      ctx.drawImage(
        sheet!, W * 3 + (view % 4) * PLANE.w, BALL + Math.floor(view / 4) * PLANE.h, PLANE.w, PLANE.h,
        Math.round(p.x - PLANE.w / 2), Math.round(HEADROOM + p.y - PLANE.h / 2), PLANE.w, PLANE.h,
      )
    }

    const drawTravel = (angle: number, travelled: number, frame: number, dy: number) => {
      const side = Math.cos(angle)
      const behind = Math.sin(angle) > 0
      let eyes = REST_EYES
      if (frame !== BLINK && Math.abs(side) > 0.3) {
        eyes = side < 0 ? (side < -0.7 ? 0 : 1) : side > 0.7 ? 3 : 2
      }
      drawRoute(angle, travelled, true)
      if (behind) drawPlane(angle)
      drawLeaning(frame, dy, side * 0.2 * smooth(travelled), eyes)
      drawRoute(angle, travelled, false)
      if (!behind) drawPlane(angle)
    }

    const drawWater = (level: number) => {
      const cw = W + SIDE * 2
      const image = water.ctx.createImageData(cw, H)
      const drift = Math.floor(flow)
      for (let sx = 0; sx < cw; sx++) {
        const x = sx + drift
        const surface = Math.round(level + Math.sin(x / 17) * 2.4 + Math.sin((sx + flow * 1.35) / 7.3) * 1.1)
        const density = (Math.min(sx, cw - 1 - sx) + 1) / 15
        for (let y = Math.max(0, surface); y < H; y++) {
          // loose pixels at the sides instead of a hard edge
          if (density < 1 && hash(x, y) > density) continue
          const depth = y - surface
          const checker = (x + y) % 2 === 0
          let c = WATER.deep
          if (depth === 0 || (depth === 1 && hash(x, 1) < 0.45)) c = WATER.foam
          else if (depth < 4 || (depth < 7 && checker)) c = WATER.light
          else if (depth < 17 || (depth < 21 && checker)) c = WATER.mid
          if (depth > 8 && y % 6 === 2 && Math.sin((sx + flow * 1.2) / 10 + y * 1.7) > 0.74) c = WATER.light
          const i = (y * cw + sx) * 4
          image.data[i] = c[0]
          image.data[i + 1] = c[1]
          image.data[i + 2] = c[2]
          image.data[i + 3] = 255
        }
      }
      water.ctx.putImageData(image, 0, 0)
      ctx.drawImage(water.canvas, -SIDE, HEADROOM)
    }

    const drawWind = (strength: number) => {
      ctx.fillStyle = STEEL
      ctx.globalAlpha = 0.55 * strength
      const span = W + SIDE * 2 + 60
      for (let i = 0; i < 6; i++) {
        const x = span - ((flow * (1.5 + (i % 3) * 0.35) + i * 83) % span) - SIDE - 30
        ctx.fillRect(Math.round(x), HEADROOM + 8 + ((i * 47) % 118), 12 + (i % 3) * 7, 1)
      }
      ctx.globalAlpha = 1
    }

    /** Water rises, the foil takes off, then carving turns with an occasional touchdown. */
    const moveSurf = (s: Surf, now: number, dt: number) => {
      if (s.end !== null) {
        const k = clamp01((dt * 2) / Math.max(dt, s.end + DRAIN_MS - now)) // fast first, then easing out
        s.level = mix(s.level, DRAINED, k)
        s.dy = mix(s.dy, 0, k)
        s.lean = mix(s.lean, 0, k)
        return 0
      }
      const t = now - s.start
      const rise = smooth(t / 550)
      const crouch = smooth((t - 550) / 300)
      const lift = smooth((t - 850) / 650)
      const glide = t - 1500
      const ramp = smooth(glide / 1500)

      const cycle = glide > 0 ? glide % TOUCH_EVERY : 0
      const touch = Math.sin(clamp01((cycle - 5600) / 900) * Math.PI)
      const touches = glide > 0 ? Math.floor((glide + TOUCH_EVERY - 6050) / TOUCH_EVERY) : 0

      s.level = mix(mix(DRAINED, CHEST, rise), GLIDE, lift) - touch * 9
      s.dy = mix(rise * 6 + crouch * 5, LIFT, lift) + ramp * Math.sin(glide / 620) * 2 + touch * 11
      s.lean = ramp * Math.sin(glide / 640) * (1 - touch * 0.6)

      if (now > nextSpray) {
        nextSpray = now + 60
        if (lift > 0 && lift < 1) spray(HEAD_X + 6, s.level, now, 6, 110, 150)
        else if (Math.abs(s.lean) > 0.45) {
          spray(s.lean > 0 ? W - 20 : 20, s.level, now, 2, 40 + Math.abs(s.lean) * 45, 26)
        }
      }
      if (touches > s.touches) {
        s.touches = touches
        spray(HEAD_X + 6, s.level, now, 34, 120, 170)
      }
      return lift
    }

    const drawLive = (now: number) => {
      const dt = Math.min(50, now - lastNow)
      lastNow = now
      let dy = now % 3000 < 1400 ? 0 : 1 // breathing
      let frame = REST

      if (now > nextBrows) {
        browsUntil = now + 500
        nextBrows = now + 5000 + Math.random() * 4000
      }
      if (now < browsUntil) frame = BROWS
      if (now > nextBlink) {
        frame = BLINK
        if (now > nextBlink + 130) {
          // now and then a double blink
          nextBlink = now + (Math.random() < 0.2 ? 160 : 2200 + Math.random() * 2600)
        }
      }

      const playing = wanted.current.activity === 'football'
      const surfing = wanted.current.activity === 'surf'

      if (surfing && surf === null) {
        surf = { start: now, end: null, level: DRAINED, dy: 0, lean: 0, touches: 0 }
      } else if (!surfing && surf !== null && surf.end === null) {
        surf.end = now
        // a few drops run off the cap
        for (const [x, delay] of [[70, 0], [118, 90], [84, 190]]) {
          sparks.push({ x, y: 22, vx: 0, vy: 10, gravity: 420, born: now + delay, life: 420, color: FOAM })
        }
      }
      if (surf !== null && surf.end !== null && now - surf.end > DRAIN_MS) surf = null

      // the ball waits until the water is gone
      if (playing && surf === null && ballStart === null) {
        ballStart = now - BOUNCE_MS / 2 // appears at the top of its arc
        bounces = 0
        const peak = narrow.matches ? 24 : 46
        burst(HEAD_X + 2, HEAD_Y - BALL / 2 - peak, now, 8)
      } else if (!playing && ballStart !== null) {
        ballStart = null
        burst(ballAt.x, ballAt.y, now, 8)
      }

      if (ballStart !== null) {
        const t = (now - ballStart) / BOUNCE_MS
        const n = Math.floor(t)
        const u = t - n
        const peak = narrow.matches ? 24 : 46
        const from = DRIFT[n % DRIFT.length]
        const to = DRIFT[(n + 1) % DRIFT.length]
        ballAt = {
          x: HEAD_X + from + (to - from) * u,
          y: HEAD_Y - BALL / 2 + 1 - peak * 4 * u * (1 - u),
        }
        if (n > bounces) {
          bounces = n
          burst(ballAt.x, HEAD_Y, now, 6)
        }
        // crouch, push up through the ball, settle
        if (u > 0.78) dy = u > 0.93 ? 1 : 2
        else if (n > 0 && u < 0.14) dy = u < 0.08 ? -2 : -1
        else dy = 0
        if (frame === REST && u > 0.3 && u < 0.7) frame = BROWS
      }

      if (wanted.current.activity === 'travel' && surf === null && flight === null) {
        flight = now
        const p = orbitPoint(Math.PI)
        burst(p.x, p.y, now, 8)
      } else if (wanted.current.activity !== 'travel' && flight !== null) {
        flight = null
        burst(planeAt.x, planeAt.y, now, 8)
      }

      if (flight !== null) {
        // takes off on the left and heads behind the head first
        const travelled = ((now - flight) / ORBIT.ms) * Math.PI * 2
        const angle = Math.PI - travelled
        planeAt = orbitPoint(angle)
        // looks up when the plane passes behind the cap
        if (frame === REST && Math.sin(angle) > 0.9) frame = BROWS
        drawTravel(angle, travelled, frame, dy)
      } else if (surf !== null) {
        const speed = moveSurf(surf, now, dt)
        flow += (dt / 1000) * mix(24, 105, speed)
        const t = now - surf.start
        if (surf.end === null && t > 800 && t < 1900) frame = BROWS
        if (speed > 0) drawWind(speed)
        drawLeaning(frame, Math.round(surf.dy), surf.lean)
        drawWater(surf.level)
      } else {
        drawBody(frame, dy)
      }
      if (ballStart !== null) drawBall(ballAt.x, ballAt.y, Math.floor(now / 90) % 8)

      sparks = sparks.filter((s) => now - s.born < s.life)
      for (const s of sparks) {
        const age = (now - s.born) / 1000
        if (age < 0) continue
        ctx.fillStyle = s.color
        ctx.fillRect(
          Math.round(s.x + s.vx * age),
          Math.round(HEADROOM + s.y + s.vy * age + (s.gravity * age * age) / 2),
          2, 2,
        )
      }
    }

    const tick = (now: number) => {
      raf = 0
      if (!sheet) return
      const goal = wanted.current.active ? LIVE : 0
      const still = reduced.matches

      // let the water drain before turning back into the photo
      const draining = goal === 0 && surf !== null

      if (still) {
        step = goal
        surf = null
      } else if (step !== goal && !draining && now - lastStep >= STEP_MS) {
        step += Math.sign(goal - step)
        lastStep = now
        if (step === LIVE) {
          nextBlink = now + 900
          nextBrows = now + 350
          browsUntil = 0
        } else {
          ballStart = null
          surf = null
          flight = null
          sparks = []
        }
      }

      ctx.setTransform(1, 0, 0, 1, SIDE, 0)
      ctx.clearRect(-SIDE, 0, W + SIDE * 2, H + HEADROOM)
      img.style.opacity = step === 0 ? '1' : '0'
      if (step > 0 && step < LIVE) {
        ctx.drawImage(blocks[step - 1], 0, HEADROOM)
      } else if (step === LIVE && still) {
        if (wanted.current.activity === 'travel') drawTravel(Math.PI / 5, 2.4, REST, 0)
        else drawBody(REST, 0)
        if (wanted.current.activity === 'football') drawBall(HEAD_X, HEAD_Y - BALL / 2 + 1, 0)
        if (wanted.current.activity === 'surf') drawWater(GLIDE - 8)
      } else if (step === LIVE) {
        drawLive(now)
      }

      if (!still && (step !== 0 || goal !== 0)) raf = requestAnimationFrame(tick)
    }

    wake.current = () => {
      if (!sheet) {
        if (wanted.current.active) load()
        return
      }
      if (!raf) raf = requestAnimationFrame(tick)
    }
    raiseBrows.current = () => {
      browsUntil = performance.now() + 600
    }

    let wasVisible = false
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          wasVisible = true
          load() // ready before the first hover
        } else if (wasVisible) {
          wasVisible = false
          setHovered(false)
          setPinned(false)
          leaveView.current?.()
        }
      },
      { rootMargin: '100px' },
    )
    observer.observe(root)

    return () => {
      disposed = true
      observer.disconnect()
      cancelAnimationFrame(raf)
      img.style.opacity = '1'
      wake.current = () => {}
      raiseBrows.current = () => {}
    }
  }, [src])

  return (
    // 398px = exactly 2 CSS pixels per sprite pixel
    <div ref={rootRef} className="relative w-full" style={{ maxWidth: W * 2 }}>
      <img ref={imgRef} src={src} alt={alt} className="block w-full rounded-t-[16px]" />
      <canvas
        ref={canvasRef}
        width={W + SIDE * 2}
        height={H + HEADROOM}
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 z-10"
        style={{
          imageRendering: 'pixelated',
          left: `${(-SIDE / W) * 100}%`,
          width: `${((W + SIDE * 2) / W) * 100}%`,
        }}
      />
      <button
        type="button"
        aria-label="Pixel art version of the portrait"
        aria-pressed={pinned}
        className="absolute inset-0 z-20 w-full rounded-t-[16px] focus-visible:outline-2 focus-visible:outline-steel-mist"
        onPointerEnter={(e) => e.pointerType === 'mouse' && setHovered(true)}
        onPointerLeave={(e) => e.pointerType === 'mouse' && setHovered(false)}
        onPointerDown={(e) => {
          pointerType.current = e.pointerType
        }}
        onClick={(e) => {
          // Touch and keyboard toggle; a mouse is already hovering, so it gets a reaction.
          if (e.detail === 0 || pointerType.current !== 'mouse') setPinned((p) => !p)
          else raiseBrows.current()
        }}
      />
    </div>
  )
}
