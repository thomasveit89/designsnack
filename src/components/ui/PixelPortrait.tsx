'use client'

import { useEffect, useRef, useState } from 'react'

/**
 * Portrait photo that breaks into blocks and resolves into a pixel-art sprite.
 * Everything is drawn on one canvas at the sprite's native resolution.
 *
 * Sprite sheet (tommy-pixel.png): three 199x241 frames (rest, blink, brows up)
 * followed by eight 17x17 football frames along the top.
 */
const W = 199
const H = 241
const HEADROOM = 80 // rows above the photo, where the ball flies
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

type Spark = { x: number; y: number; vx: number; vy: number; born: number }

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
  /** Keep a football in the air while true. */
  football?: boolean
  /** Called when the portrait scrolls out of view. */
  onLeaveView?: () => void
}

export function PixelPortrait({ src, alt, football = false, onLeaveView }: PixelPortraitProps) {
  const rootRef = useRef<HTMLDivElement>(null)
  const imgRef = useRef<HTMLImageElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const pointerType = useRef('mouse')
  const [hovered, setHovered] = useState(false)
  const [pinned, setPinned] = useState(false)

  const active = hovered || pinned || football
  const wanted = useRef({ active, football })
  const wake = useRef<() => void>(() => {})
  const raiseBrows = useRef<() => void>(() => {})
  const leaveView = useRef(onLeaveView)

  useEffect(() => {
    leaveView.current = onLeaveView
  }, [onLeaveView])

  // A short linger on the way out keeps quick mouse passes from flickering.
  useEffect(() => {
    if (active) {
      wanted.current = { active, football }
      wake.current()
      return
    }
    const id = setTimeout(() => {
      wanted.current = { active: false, football: false }
      wake.current()
    }, 250)
    return () => clearTimeout(id)
  }, [active, football])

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

    const burst = (x: number, y: number, now: number, count: number) => {
      for (let i = 0; i < count; i++) {
        const a = (i / count) * Math.PI * 2 + 0.4
        sparks.push({ x, y, vx: Math.cos(a) * 45, vy: Math.sin(a) * 45, born: now })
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

    const drawLive = (now: number) => {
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

      if (wanted.current.football && ballStart === null) {
        ballStart = now - BOUNCE_MS / 2 // appears at the top of its arc
        bounces = 0
        const peak = narrow.matches ? 24 : 46
        burst(HEAD_X + 2, HEAD_Y - BALL / 2 - peak, now, 8)
      } else if (!wanted.current.football && ballStart !== null) {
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

      drawBody(frame, dy)
      if (ballStart !== null) drawBall(ballAt.x, ballAt.y, Math.floor(now / 90) % 8)

      ctx.fillStyle = STEEL
      sparks = sparks.filter((s) => now - s.born < 280)
      for (const s of sparks) {
        const age = (now - s.born) / 1000
        ctx.fillRect(Math.round(s.x + s.vx * (age + 0.12)), Math.round(HEADROOM + s.y + s.vy * (age + 0.12)), 2, 2)
      }
    }

    const tick = (now: number) => {
      raf = 0
      if (!sheet) return
      const goal = wanted.current.active ? LIVE : 0
      const still = reduced.matches

      if (still) {
        step = goal
      } else if (step !== goal && now - lastStep >= STEP_MS) {
        step += Math.sign(goal - step)
        lastStep = now
        if (step === LIVE) {
          nextBlink = now + 900
          nextBrows = now + 350
          browsUntil = 0
        } else {
          ballStart = null
          sparks = []
        }
      }

      ctx.clearRect(0, 0, W, H + HEADROOM)
      img.style.opacity = step === 0 ? '1' : '0'
      if (step > 0 && step < LIVE) {
        ctx.drawImage(blocks[step - 1], 0, HEADROOM)
      } else if (step === LIVE && still) {
        drawBody(REST, 0)
        if (wanted.current.football) drawBall(HEAD_X, HEAD_Y - BALL / 2 + 1, 0)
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
        width={W}
        height={H + HEADROOM}
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-0 z-10 w-full"
        style={{ imageRendering: 'pixelated' }}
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
