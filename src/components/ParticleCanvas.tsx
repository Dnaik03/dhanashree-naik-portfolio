// ============================================================
//  ParticleCanvas.tsx — the particle burst + dot-and-line portrait
//  (with upward dot-stream when triggered via "Waiting for you at the top")
// ============================================================
import { useEffect, useRef } from 'react'
import { content } from '../data/content'
import type { Phase, Theme } from '../types'
import { ASCEND_TO_PORTRAIT_EVENT } from './Footer'

// ---------------- TUNING (safe to tweak) ----------------
const K = 0.03 // spring stiffness: higher = snappier assembly
const DAMP = 0.8 // velocity damping per frame: lower = more settled, higher = bouncier
const MOUSE_RADIUS = 95 // px: how close the cursor must be to disturb particles
const MOUSE_PUSH = 5 // how hard the cursor pushes them
// Keep in sync with the colours in index.css
const PALETTE = {
  light: { fg: '#18181B', accent: '#C89D5C' },
  dark: { fg: '#F4F4F6', accent: '#C89D5C' },
}

// Wordmark font size — shared with Preloader so the particles appear exactly where the text was
export function getWordmarkSize() {
  const width =
    window.visualViewport?.width ??
    document.documentElement.clientWidth

  const nameWidthFactor = content.name.length * 0.78

  return Math.round(
    Math.min(84, width * 0.07, (width * 0.88) / nameWidthFactor),
  )
}

interface Source {
  w: number
  h: number
  ox: number // where the fitted photo starts inside the canvas
  oy: number
  tone: Float32Array // brightness after strong local contrast (0 dark … 1 light)
  edge: Float32Array // edge strength per pixel (0–1)
  subject: Float32Array // 0 = plain background, 1 = you (skin / hair / clothes)
  skin: Float32Array // 1 where the pixel is skin
  toneFace: Float32Array // tone stretched to full range INSIDE the face, so features pop
}

// Fast box blur (separable, running sum). Used to find detail and the "subject" mask.
function boxBlur(src: Float32Array, w: number, h: number, r: number): Float32Array {
  const tmp = new Float32Array(w * h)
  const out = new Float32Array(w * h)
  const size = 2 * r + 1
  for (let y = 0; y < h; y++) {
    let acc = 0
    const row = y * w
    for (let x = -r; x <= r; x++) acc += src[row + Math.min(w - 1, Math.max(0, x))]
    for (let x = 0; x < w; x++) {
      tmp[row + x] = acc / size
      acc += src[row + Math.min(w - 1, x + r + 1)] - src[row + Math.max(0, x - r)]
    }
  }
  for (let x = 0; x < w; x++) {
    let acc = 0
    for (let y = -r; y <= r; y++) acc += tmp[Math.min(h - 1, Math.max(0, y)) * w + x]
    for (let y = 0; y < h; y++) {
      out[y * w + x] = acc / size
      acc += tmp[Math.min(h - 1, y + r + 1) * w + x] - tmp[Math.max(0, y - r) * w + x]
    }
  }
  return out
}

const smooth = (a: number, b: number, x: number) => {
  const t = Math.min(1, Math.max(0, (x - a) / (b - a)))
  return t * t * (3 - 2 * t)
}

// Stand-in portrait (head + shoulders) drawn in code, used when portrait.jpg is missing
function makePlaceholder(): HTMLCanvasElement {
  const c = document.createElement('canvas')
  c.width = 600
  c.height = 760
  const g = c.getContext('2d')!
  g.fillStyle = '#EFEAE2'
  g.fillRect(0, 0, 600, 760)
  g.fillStyle = '#1b1816' // hair
  g.beginPath()
  g.ellipse(300, 300, 190, 250, 0, 0, Math.PI * 2)
  g.fill()
  g.fillStyle = '#26232a' // blazer
  g.beginPath()
  g.moveTo(40, 760)
  g.quadraticCurveTo(60, 540, 230, 520)
  g.lineTo(370, 520)
  g.quadraticCurveTo(540, 540, 560, 760)
  g.closePath()
  g.fill()
  g.fillStyle = '#b98a6a' // neck
  g.fillRect(262, 440, 76, 100)
  g.fillStyle = '#d2a283' // face
  g.beginPath()
  g.ellipse(300, 330, 112, 148, 0, 0, Math.PI * 2)
  g.fill()
  g.fillStyle = '#1b1816' // fringe
  g.beginPath()
  g.ellipse(300, 225, 118, 60, 0, Math.PI, Math.PI * 2)
  g.fill()
  g.strokeStyle = '#3a2a22' // eyes + smile
  g.lineWidth = 5
  g.lineCap = 'round'
  g.beginPath()
  g.moveTo(245, 320)
  g.quadraticCurveTo(262, 308, 280, 320)
  g.moveTo(320, 320)
  g.quadraticCurveTo(338, 308, 355, 320)
  g.moveTo(255, 395)
  g.quadraticCurveTo(300, 440, 345, 395)
  g.stroke()
  return c
}

interface Props {
  phase: Phase
  theme: Theme
  fadeOut?: boolean
}

export default function ParticleCanvas({
  phase,
  theme,
  fadeOut = false,
}: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const api = useRef<{ burst: () => void; setTheme: (t: Theme) => void; ascendFromBottom: () => void } | null>(null)

  // ---------------- Engine (created once) ----------------
  useEffect(() => {
    const canvas = canvasRef.current!
    const ctx = canvas.getContext('2d')!
    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const N = document.documentElement.clientWidth < 768 ? 5000 : 9500 // particle count (fewer on phones)

    const px = new Float32Array(N)
    const py = new Float32Array(N)
    const vx = new Float32Array(N)
    const vy = new Float32Array(N)
    const tx = new Float32Array(N)
    const ty = new Float32Array(N)
    const delay = new Float32Array(N)
    let links = new Uint32Array(0)

    let W = 0
    let H = 0
    let started = false
    let seeded = false
    let t0 = 0
    let linkT0 = 0
    let currentTheme: Theme = 'light'
    let colors = PALETTE.light
    let source: Source | null = null
    let image: HTMLImageElement | HTMLCanvasElement | null = null
    let visible = true
    let raf = 0
    let last = performance.now()
    let resizeTimer = 0
    const mouse = { x: -9999, y: -9999 }



    function getBox() {
      const viewportWidth = document.documentElement.clientWidth
      const viewportHeight = document.documentElement.clientHeight

      if (viewportWidth >= 1024) {
        return {
          x: W * 0.52,
          y: 92,
          w: W * 0.48 - 16,
          h: H - 92,
        }
      }

      if (viewportWidth < 768) {
        const width = Math.min(W * 0.98, 410)

        return {
          x: (W - width) / 2,
          y: 48,
          w: width,
          h: Math.min(viewportHeight * 0.48, 375),
        }
      }

      return {
        x: 0,
        y: 64,
        w: W,
        h: Math.min(viewportHeight * 0.28, 185),
      }
    }



    function seedFallbackTargets() {
      for (let i = 0; i < N; i++) {
        tx[i] = W * 0.75 + (Math.random() - 0.5) * 200
        ty[i] = H * 0.5 + (Math.random() - 0.5) * 300
        if (!seeded) {
          px[i] = tx[i]
          py[i] = ty[i]
        }
      }
      seeded = true
    }

    function prepareSource() {
      if (!image) return
      const box = getBox()
      const iw = 'naturalWidth' in image ? image.naturalWidth : image.width
      const ih = 'naturalHeight' in image ? image.naturalHeight : image.height
      const { top, height } = content.portrait.crop
      const sy = ih * top
      const sh = ih * height
      const ar = iw / sh
      let w = box.w
      let h = w / ar
      if (h > box.h) {
        h = box.h
        w = h * ar
      }
      w = Math.max(40, Math.round(w))
      h = Math.max(40, Math.round(h))

      const off = document.createElement('canvas')
      off.width = w
      off.height = h
      const octx = off.getContext('2d', { willReadFrequently: true })!
      octx.drawImage(image, 0, sy, iw, sh, 0, 0, w, h)
      const d = octx.getImageData(0, 0, w, h).data

      const n = w * h
      const luma = new Float32Array(n)
      const sat = new Float32Array(n)
      for (let i = 0; i < n; i++) {
        const r = d[i * 4] / 255
        const g = d[i * 4 + 1] / 255
        const b = d[i * 4 + 2] / 255
        luma[i] = 0.299 * r + 0.587 * g + 0.114 * b
        const mx = Math.max(r, g, b)
        sat[i] = (mx - Math.min(r, g, b)) / Math.max(mx, 0.001)
      }

      const b1 = boxBlur(luma, w, h, 1)
      const b3 = boxBlur(luma, w, h, 3)
      const b15 = boxBlur(luma, w, h, 15)
      const satB = boxBlur(sat, w, h, 3)
      const absDiff = new Float32Array(n)
      for (let i = 0; i < n; i++) absDiff[i] = Math.abs(luma[i] - b3[i])
      const variance = boxBlur(absDiff, w, h, 5)

      const edge = new Float32Array(n)
      const tone = new Float32Array(n)
      const subject = new Float32Array(n)
      const skin = new Float32Array(n)
      let maxG = 0.0001
      for (let y = 1; y < h - 1; y++) {
        for (let x = 1; x < w - 1; x++) {
          const i = y * w + x
          const gx = b1[i + 1] - b1[i - 1]
          const gy = b1[i + w] - b1[i - w]
          const g = Math.sqrt(gx * gx + gy * gy)
          edge[i] = g
          if (g > maxG) maxG = g
        }
      }
      for (let i = 0; i < n; i++) {
        edge[i] = Math.min(1, Math.max(0, (edge[i] / maxG - 0.05) / 0.3))
        tone[i] = Math.min(1, Math.max(0, 0.5 + (b1[i] - 0.5) * 0.9 + (b1[i] - b15[i]) * 3.4))
        skin[i] = smooth(0.12, 0.25, satB[i])
        const dark = smooth(0.24, 0.12, b3[i])
        const bright = smooth(0.68, 0.8, b3[i])
        const texture = smooth(0.01, 0.028, variance[i])
        subject[i] = Math.max(skin[i], dark, bright, texture)
      }

      const hist = new Float32Array(256)
      let skinCount = 0
      for (let i = 0; i < n; i++) {
        if (skin[i] > 0.5) {
          hist[Math.min(255, (tone[i] * 255) | 0)]++
          skinCount++
        }
      }
      let lo = 0
      let hi = 1
      if (skinCount > 50) {
        let acc = 0
        let loSet = false
        for (let b = 0; b < 256; b++) {
          acc += hist[b]
          if (!loSet && acc >= skinCount * 0.03) {
            lo = b / 255
            loSet = true
          }
          if (acc >= skinCount * 0.97) {
            hi = b / 255
            break
          }
        }
      }
      const toneFace = new Float32Array(n)
      for (let i = 0; i < n; i++) toneFace[i] = Math.min(1, Math.max(0, (tone[i] - lo) / Math.max(0.05, hi - lo)))

      source = {
        w,
        h,
        ox: box.x + (box.w - w) / 2,
        oy: box.y + (box.h - h) * (window.innerWidth >= 1024 ? 1 : 0.5),
        tone,
        edge,
        subject,
        skin,
        toneFace,
      }
    }

    function assignTargets() {
      if (!source) {
        seedFallbackTargets()
        return
      }
      const { w, h, ox, oy, tone, edge, subject, skin, toneFace } = source
      const step = Math.max(2, w / 150)
      const gw = Math.floor(w / step)
      const gh = Math.floor(h / step)
      const grid = new Float32Array(gw * gh)
      const FACE_GAIN = 1.2
      const FACE_GAMMA = 1.7

      let sum = 0
      for (let gy = 0; gy < gh; gy++) {
        for (let gx = 0; gx < gw; gx++) {
          const px0 = Math.min(w - 1, Math.floor((gx + 0.5) * step))
          const py0 = Math.min(h - 1, Math.floor((gy + 0.5) * step))
          const i = py0 * w + px0
          const t = currentTheme === 'light' ? 1 - tone[i] : tone[i]
          const tf = currentTheme === 'light' ? 1 - toneFace[i] : toneFace[i]
          const sk = skin[i]
          const ink =
            subject[i] *
            ((1 - sk) * (Math.pow(t, 1.35) * 0.8 + 0.3 * edge[i]) + sk * (FACE_GAIN * Math.pow(tf, FACE_GAMMA) + 0.5 * edge[i]))
          const fade = (1 - smooth(0.84, 1, py0 / h)) * smooth(0, 0.04, px0 / w) * smooth(0, 0.04, 1 - px0 / w)
          const v = Math.min(1, Math.max(0, ink * fade))
          grid[gy * gw + gx] = v
          sum += v
        }
      }
      const gain = N / Math.max(sum, 0.0001)
      for (let k = 0; k < grid.length; k++) grid[k] = Math.min(1, grid[k] * gain)

      const pts: number[] = []
      for (let gy = 0; gy < gh; gy++) {
        for (let gx = 0; gx < gw; gx++) {
          const k = gy * gw + gx
          const old = grid[k]
          const dot = old >= 0.5 ? 1 : 0
          if (dot) pts.push(gx, gy)
          const err = old - dot
          if (gx + 1 < gw) grid[k + 1] += (err * 7) / 16
          if (gy + 1 < gh) {
            if (gx > 0) grid[k + gw - 1] += (err * 3) / 16
            grid[k + gw] += (err * 5) / 16
            if (gx + 1 < gw) grid[k + gw + 1] += err / 16
          }
        }
      }

      const count = pts.length / 2
      if (count === 0) {
        seedFallbackTargets()
        return
      }
      const order = Array.from({ length: count }, (_, i) => i)
      for (let i = count - 1; i > 0; i--) {
        const j = (Math.random() * (i + 1)) | 0
        const tmp = order[i]
        order[i] = order[j]
        order[j] = tmp
      }
      for (let i = 0; i < N; i++) {
        const o = order[i % count]
        tx[i] = ox + (pts[o * 2] + Math.random()) * step
        ty[i] = oy + (pts[o * 2 + 1] + Math.random()) * step
        if (!seeded) {
          px[i] = tx[i]
          py[i] = ty[i]
        }
      }
      seeded = true
      buildLinks(Math.max(7, Math.sqrt((w * h) / N) * 1.6))
      if (started) linkT0 = performance.now()
    }

    function buildLinks(maxDist: number) {
      const cell = maxDist
      const cols = Math.ceil(W / cell) + 2
      const grid = new Map<number, number[]>()
      for (let i = 0; i < N; i++) {
        const key = ((tx[i] / cell) | 0) + ((ty[i] / cell) | 0) * cols
        const arr = grid.get(key)
        if (arr) arr.push(i)
        else grid.set(key, [i])
      }
      const out: number[] = []
      const max2 = maxDist * maxDist
      for (let i = 0; i < N; i++) {
        const gx = (tx[i] / cell) | 0
        const gy = (ty[i] / cell) | 0
        let b1 = -1
        let b2 = -1
        let d1 = max2
        let d2 = max2
        for (let oy = -1; oy <= 1; oy++) {
          for (let ox = -1; ox <= 1; ox++) {
            const arr = grid.get(gx + ox + (gy + oy) * cols)
            if (!arr) continue
            for (const j of arr) {
              if (j === i) continue
              const dx = tx[i] - tx[j]
              const dy = ty[i] - ty[j]
              const d = dx * dx + dy * dy
              if (d < d1) {
                d2 = d1
                b2 = b1
                d1 = d
                b1 = j
              } else if (d < d2) {
                d2 = d
                b2 = j
              }
            }
          }
        }
        if (b1 >= 0) out.push(i, b1)
        if (b2 >= 0 && (i & 1) === 0) out.push(i, b2)
      }
      links = Uint32Array.from(out)
    }

    function layout() {
      const parent = canvas.parentElement!
      W = parent.clientWidth
      H = parent.clientHeight
      canvas.width = W * dpr
      canvas.height = H * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      prepareSource()
      assignTargets()
    }

    function sampleWordmark(): number[] {
      const size = getWordmarkSize()
      const hh = Math.ceil(size * 2)
      const c = document.createElement('canvas')
      c.width = W
      c.height = hh
      const g = c.getContext('2d', { willReadFrequently: true })!
      g.font = `500 ${size}px "Cormorant Garamond", Georgia, serif`
      g.textBaseline = 'middle'
      g.fillStyle = '#000'
      const tracking = size * 0.18
      const space = size * 0.5
      let total = 0
      for (const chr of content.name) total += chr === ' ' ? space : g.measureText(chr).width + tracking
      let x = (W - total) / 2
      for (const chr of content.name) {
        if (chr === ' ') {
          x += space
          continue
        }
        g.fillText(chr, x, hh / 2)
        x += g.measureText(chr).width + tracking
      }
      const data = g.getImageData(0, 0, W, hh).data
      const offY = H / 2 - hh / 2
      const pts: number[] = []
      for (let y = 0; y < hh; y += 2) {
        for (let xx = 0; xx < W; xx += 2) {
          if (data[(y * W + xx) * 4 + 3] > 128) pts.push(xx, y + offY)
        }
      }
      return pts
    }

    function burst() {
      if (started) return
      if (!seeded) {
        prepareSource()
        assignTargets()
      }
      const pts = sampleWordmark()
      const n = pts.length / 2
      for (let i = 0; i < N; i++) {
        if (n > 0) {
          const k = ((Math.random() * n) | 0) * 2
          px[i] = pts[k] + (Math.random() - 0.5) * 1.5
          py[i] = pts[k + 1] + (Math.random() - 0.5) * 1.5
        } else {
          px[i] = W / 2
          py[i] = window.innerHeight / 2
        }
        vx[i] = reduced ? 0 : 3 + Math.random() * 14
        vy[i] = reduced ? 0 : (Math.random() - 0.5) * 9
        delay[i] = reduced ? 0 : Math.random() * 0.16
        if (reduced) {
          px[i] = tx[i]
          py[i] = ty[i]
        }
      }
      seeded = true
      t0 = performance.now()
      linkT0 = t0
      started = true
    }

    // Streams dots upward from the bottom edge into the portrait when "Waiting for you at the top" is clicked
    function ascendFromBottom() {
      if (!started) {
        burst()
      }
      const now = performance.now()
      const box = getBox()
      for (let i = 0; i < N; i++) {
        if (reduced) {
          px[i] = tx[i]
          py[i] = ty[i]
          continue
        }
        const wave = Math.sin(i * 0.17) * 24
        px[i] = box.x + Math.random() * box.w + wave * 0.35
        py[i] = H + 12 + Math.random() * 160
        vx[i] = Math.sin(i * 0.43) * 2.4
        vy[i] = -(8 + Math.random() * 11)
        delay[i] = (i % 120) * 0.0022
      }
      t0 = now
      linkT0 = now
    }

    function setTheme(t: Theme) {
      if (t === currentTheme) return
      currentTheme = t
      colors = PALETTE[t]
      assignTargets()
    }

    function frame(now: number) {
      raf = requestAnimationFrame(frame)
      if (!started || !visible) {
        last = now
        return
      }
      const dt = Math.min(0.05, (now - last) / 1000)
      last = now
      const f = dt * 60
      const damp = Math.pow(DAMP, f)
      const t = (now - t0) / 1000
      const R2 = MOUSE_RADIUS * MOUSE_RADIUS
      const mx = mouse.x
      const my = mouse.y

      for (let i = 0; i < N; i++) {
        const age = t - delay[i]
        if (age < 0) continue
        let x = px[i]
        let y = py[i]
        let nvx = vx[i]
        let nvy = vy[i]

        const idle = Math.min(1, Math.max(0, (age - 0.9) / 0.6))
        const gx = tx[i] + Math.sin(t * 0.9 + i * 0.37) * 0.9 * idle
        const gy = ty[i] + Math.cos(t * 0.8 + i * 0.53) * 0.9 * idle

        nvx += (gx - x) * K * f
        nvy += (gy - y) * K * f

        if (age < 0.6) nvy += Math.sin(t * 10 + i * 0.5) * 0.35 * (1 - age / 0.6) * f

        const dx = x - mx
        const dy = y - my
        const d2 = dx * dx + dy * dy
        if (d2 < R2) {
          const d = Math.sqrt(d2) || 1
          let s = 1 - d / MOUSE_RADIUS
          s = s * s * MOUSE_PUSH * f
          nvx += (dx / d) * s
          nvy += (dy / d) * s
        }

        nvx *= damp
        nvy *= damp
        x += nvx * f
        y += nvy * f
        px[i] = x
        py[i] = y
        vx[i] = nvx
        vy[i] = nvy
      }

      if (t < 1.15) {
        const trailFade = 1 - smooth(0.65, 1.15, t)
        ctx.globalCompositeOperation = 'destination-out'
        ctx.globalAlpha = 1
        ctx.fillStyle = `rgba(0,0,0,${(0.3 * trailFade).toFixed(3)})`
        ctx.fillRect(0, 0, W, H)
        ctx.globalCompositeOperation = 'source-over'
      } else {
        ctx.clearRect(0, 0, W, H)
      }

      const la = Math.min(1, Math.max(0, ((now - linkT0) / 1000 - 0.45) / 0.7))
      if (la > 0 && links.length) {
        ctx.globalAlpha = 0.09 * la
        ctx.strokeStyle = colors.fg
        ctx.lineWidth = 0.6
        ctx.beginPath()
        for (let k = 0; k < links.length; k += 2) {
          const a = links[k]
          const b = links[k + 1]
          ctx.moveTo(px[a], py[a])
          ctx.lineTo(px[b], py[b])
        }
        ctx.stroke()
      }

      const s = W < 768 ? 1.25 : 1.4
      ctx.globalAlpha = 0.9
      ctx.fillStyle = colors.fg
      for (let i = 0; i < N; i++) if (i % 10 !== 0) ctx.fillRect(px[i], py[i], s, s)
      ctx.fillStyle = colors.accent
      for (let i = 0; i < N; i += 10) ctx.fillRect(px[i], py[i], s * 1.2, s * 1.2)
      ctx.globalAlpha = 1
    }

    const onMove = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect()
      mouse.x = e.clientX - r.left
      mouse.y = e.clientY - r.top
    }
    const onLeave = () => {
      mouse.x = -9999
      mouse.y = -9999
    }
    const onResize = () => {
      window.clearTimeout(resizeTimer)
      resizeTimer = window.setTimeout(layout, 150)
    }
    const onAscend = () => {
      api.current?.ascendFromBottom()
    }

    window.addEventListener('pointermove', onMove)
    document.documentElement.removeEventListener('mouseleave', onLeave)
    window.addEventListener('resize', onResize)
    window.addEventListener(ASCEND_TO_PORTRAIT_EVENT, onAscend)

    const observer = new IntersectionObserver(([entry]) => (visible = entry.isIntersecting))
    observer.observe(canvas)

    const img = new Image()
    img.onload = () => {
      image = img
      layout()
    }
    img.onerror = () => {
      image = makePlaceholder()
      layout()
    }
    img.src = content.portrait.src

    layout()
    raf = requestAnimationFrame(frame)
    api.current = { burst, setTheme, ascendFromBottom }

    return () => {
      cancelAnimationFrame(raf)
      window.clearTimeout(resizeTimer)
      window.removeEventListener('pointermove', onMove)
      document.documentElement.removeEventListener('mouseleave', onLeave)
      window.removeEventListener('resize', onResize)
      window.removeEventListener(ASCEND_TO_PORTRAIT_EVENT, onAscend)
      observer.disconnect()
      api.current = null
    }
  }, [])

  useEffect(() => {
    if (phase === 'burst') api.current?.burst()
  }, [phase])

  useEffect(() => {
    api.current?.setTheme(theme)
  }, [theme])

  return (
    <canvas
      ref={canvasRef}
      className={`
      pointer-events-none absolute inset-0 h-full w-full
      transition-opacity duration-1000 ease-out
      ${fadeOut ? 'opacity-0' : 'opacity-100'}
    `}
      aria-hidden
    />
  )
}