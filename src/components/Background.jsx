import { useEffect, useRef } from 'react'
import WebGLFluidEnhanced from 'webgl-fluid-enhanced'
import { useTheme } from '../lib/theme.jsx'

// Soft pastel palettes. Kept gentle so text stays readable.
const palettes = {
  light: ['#ffb3d9', '#ffd9a8', '#fff0a8', '#b3f0cc', '#ade0ff', '#d6bcff'],
  dark: ['#b14b8f', '#6d5efc', '#3a7bd5', '#2bb6c9', '#7c5cd0', '#c45c9e'],
}

// This background is meant to fill ONE section (the hero) — it is absolutely
// positioned to its parent, not fixed to the whole page.
export default function Background() {
  const { theme } = useTheme()
  const containerRef = useRef(null)

  useEffect(() => {
    const container = containerRef.current
    if (!container) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    container.innerHTML = ''
    const sim = new WebGLFluidEnhanced(container)
    // Canonical SplashCursor / Fastfolio fluid config (what Toukoum uses).
    sim.setConfig({
      transparent: true,
      colorful: true,
      colorPalette: palettes[theme] || palettes.light,
      simResolution: 128,
      dyeResolution: 1440,
      captureResolution: 512,
      densityDissipation: 3.5,
      velocityDissipation: 2,
      pressure: 0.1,
      pressureIterations: 20,
      curl: 3,
      splatRadius: 0.2,
      splatForce: 6000,
      shading: true,
      colorUpdateSpeed: 10,
      bloom: false,
      sunrays: false,
      hover: false,
      brightness: theme === 'dark' ? 0.5 : 0.6,
    })
    sim.start()

    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    let prevX = null
    let prevY = null

    const onMove = (clientX, clientY) => {
      const canvas = container.querySelector('canvas')
      if (!canvas) return
      const r = canvas.getBoundingClientRect()
      // only paint while the cursor is over the hero area
      if (clientX < r.left || clientX > r.right || clientY < r.top || clientY > r.bottom) {
        prevX = prevY = null
        return
      }
      const lx = clientX - r.left
      const ly = clientY - r.top
      const dx = prevX == null ? 0 : (clientX - prevX) / r.width
      const dy = prevY == null ? 0 : -(clientY - prevY) / r.height
      prevX = clientX
      prevY = clientY
      sim.splatAtLocation(lx * dpr, ly, dx, dy)
    }

    const mouse = (e) => onMove(e.clientX, e.clientY)
    const touch = (e) => {
      const t = e.touches[0]
      if (t) onMove(t.clientX, t.clientY)
    }

    window.addEventListener('pointermove', mouse)
    window.addEventListener('touchmove', touch, { passive: true })
    return () => {
      window.removeEventListener('pointermove', mouse)
      window.removeEventListener('touchmove', touch)
      try {
        sim.stop()
      } catch (e) {
        /* ignore */
      }
      container.innerHTML = ''
    }
  }, [theme])

  return (
    <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
      <div ref={containerRef} className="absolute inset-0 h-full w-full" style={{ opacity: theme === 'dark' ? 0.6 : 0.75 }} />
      {/* readability wash centered behind the hero text */}
      <div
        className="absolute inset-0"
        style={{
          background:
            theme === 'dark'
              ? 'radial-gradient(60% 55% at 50% 45%, rgba(5,6,10,0.55), rgba(5,6,10,0.2) 70%, rgba(5,6,10,0) 100%)'
              : 'radial-gradient(60% 55% at 50% 45%, rgba(245,246,251,0.6), rgba(245,246,251,0.15) 70%, rgba(245,246,251,0) 100%)',
        }}
      />
    </div>
  )
}
