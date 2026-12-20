import { useEffect, useRef } from 'react'

const GLYPHS = '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ+-*/=<>[]{}()!@#$%&?:;_~^|'
const CELL_W = 14
const CELL_H = 18

function randomGlyph() {
  return GLYPHS[Math.floor(Math.random() * GLYPHS.length)]
}

export default function MatrixSpotlight({ standby = false, enableSpotlight = true, theme = 'dark'}) {
  const canvasRef = useRef(null)
  const pointerRef = useRef({
    x: -9999,
    y: -9999,
    active: false,
    strength: 0,
  })
  const standbyRef = useRef(standby)
  const spotlightRef = useRef(enableSpotlight)
  const themeRef = useRef(theme)
  const redrawRef = useRef(null)

  useEffect(() => {
    standbyRef.current = standby
    spotlightRef.current = enableSpotlight
    themeRef.current = theme
    if (!enableSpotlight) {
      pointerRef.current.strength = 0
    }
    if (redrawRef.current) {
      redrawRef.current()
    }
  }, [enableSpotlight, standby, theme])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const reducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches

    let width = window.innerWidth
    let height = window.innerHeight
    let cols = 0
    let rows = 0
    let grid = []
    let frameId = 0

    const rebuildGrid = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      width = window.innerWidth
      height = window.innerHeight
      canvas.width = Math.floor(width * dpr)
      canvas.height = Math.floor(height * dpr)
      canvas.style.width = `${width}px`
      canvas.style.height = `${height}px`
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)

      cols = Math.ceil(width / CELL_W) + 1
      rows = Math.ceil(height / CELL_H) + 1
      const total = cols * rows
      grid = new Array(total)
      for (let i = 0; i < total; i += 1) {
        grid[i] = randomGlyph()
      }
    }

    const handlePointerMove = (event) => {
      if (event.pointerType === 'touch') return
      pointerRef.current.x = event.clientX
      pointerRef.current.y = event.clientY
      pointerRef.current.active = true
      if (reducedMotion) {
        drawFrame(performance.now())
      }
    }

    const handlePointerLeave = () => {
      pointerRef.current.active = false
      if (reducedMotion) {
        drawFrame(performance.now())
      }
    }

    const handleTouchMove = (event) => {
      if (event.touches.length === 0) return
      const touch = event.touches[0]
      pointerRef.current.x = touch.clientX
      pointerRef.current.y = touch.clientY
      pointerRef.current.active = true
      if (reducedMotion) {
        drawFrame(performance.now())
      }
    }

    const handleTouchEnd = () => {
      pointerRef.current.active = false
      if (reducedMotion) {
        drawFrame(performance.now())
      }
    }

    const handleResize = () => {
      rebuildGrid()
      if (reducedMotion) {
        drawFrame(performance.now())
      }
    }

    let lastScramble = 0

    const drawFrame = (now) => {
      const isStandby = standbyRef.current
      const spotlightOn = spotlightRef.current
      const pointer = pointerRef.current

      const targetStrength = spotlightOn && pointer.active ? 1 : 0
      pointer.strength += (targetStrength - pointer.strength) * (reducedMotion ? 1 : 0.16)

      ctx.clearRect(0, 0, width, height)
      ctx.font = '500 12px "JetBrains Mono", monospace'
      ctx.textBaseline = 'middle'
      ctx.textAlign = 'center'

      const baseAlpha = isStandby ? 0.024 : spotlightOn ? 0.036 : 0.02
      const radius = Math.min(230, Math.max(145, width * 0.17))
      const radiusSq = radius * radius

      if (spotlightOn && !reducedMotion && pointer.strength > 0.08 && now - lastScramble > 75) {
        lastScramble = now
        const minCol = Math.max(0, Math.floor((pointer.x - radius) / CELL_W))
        const maxCol = Math.min(cols - 1, Math.ceil((pointer.x + radius) / CELL_W))
        const minRow = Math.max(0, Math.floor((pointer.y - radius) / CELL_H))
        const maxRow = Math.min(rows - 1, Math.ceil((pointer.y + radius) / CELL_H))

        for (let r = minRow; r <= maxRow; r += 1) {
          for (let c = minCol; c <= maxCol; c += 1) {
            if (Math.random() < 0.045) {
              grid[r * cols + c] = randomGlyph()
            }
          }
        }
      }

      const isLight = themeRef.current === 'light'
      ctx.fillStyle = isLight ? `rgba(15, 23, 42, ${baseAlpha * 1.4})` : `rgba(226, 232, 240, ${baseAlpha})`

      for (let r = 0; r < rows; r += 1) {
        const y = r * CELL_H + CELL_H * 0.5
        for (let c = 0; c < cols; c += 1) {
          const x = c * CELL_W + CELL_W * 0.5
          ctx.fillText(grid[r * cols + c], x, y)
        }
      }

      if (spotlightOn && pointer.strength > 0.02) {
        const minCol = Math.max(0, Math.floor((pointer.x - radius) / CELL_W))
        const maxCol = Math.min(cols - 1, Math.ceil((pointer.x + radius) / CELL_W))
        const minRow = Math.max(0, Math.floor((pointer.y - radius) / CELL_H))
        const maxRow = Math.min(rows - 1, Math.ceil((pointer.y + radius) / CELL_H))

        const horizRatio = Math.min(1, Math.max(0, pointer.x / Math.max(1, width)))

        for (let r = minRow; r <= maxRow; r += 1) {
          const y = r * CELL_H + CELL_H * 0.5
          const dy = y - pointer.y

          for (let c = minCol; c <= maxCol; c += 1) {
            const x = c * CELL_W + CELL_W * 0.5
            const dx = x - pointer.x
            const distSq = dx * dx + dy * dy

            if (distSq >= radiusSq) continue

            const dist = Math.sqrt(distSq)
            const falloff = 1 - dist / radius
            const intensity = falloff * falloff * pointer.strength

            if (intensity < 0.015) continue

            const glyph = grid[r * cols + c]
            const glowAlpha = isStandby ? intensity * 0.56 : intensity * 0.5

            const red = isLight ? Math.round(215 - horizRatio * 145 * (1 - falloff * 0.5)) : Math.round(245 - horizRatio * 120 * (1 - falloff * 0.65))
            const green = isLight ? Math.round(52 + falloff * 55) : Math.round(105 + falloff * 140)
            const blue = isLight ? Math.round(80 + horizRatio * 145) : Math.round(135 + horizRatio * 115)

            ctx.shadowColor = `rgba(${red}, ${green}, ${blue}, ${glowAlpha * (isLight ? 0.3 : 0.55)})`
            ctx.shadowBlur = falloff > 0.4 ? 6 * falloff : 0
            ctx.fillStyle = `rgba(${red}, ${green}, ${blue}, ${isLight ? glowAlpha * 0.72 : glowAlpha})`

            ctx.fillText(glyph, x, y)
          }
        }
        ctx.shadowBlur = 0
      }
    }

    rebuildGrid()
    redrawRef.current = () => {
      if (reducedMotion) {
        drawFrame(performance.now())
      }
    }

    if (reducedMotion) {
      drawFrame(performance.now())
    } else {
      const loop = (now) => {
        drawFrame(now)
        frameId = window.requestAnimationFrame(loop)
      }
      frameId = window.requestAnimationFrame(loop)
    }

    window.addEventListener('pointermove', handlePointerMove, { passive: true })
    window.addEventListener('pointerleave', handlePointerLeave)
    window.addEventListener('touchstart', handleTouchMove, { passive: true })
    window.addEventListener('touchmove', handleTouchMove, { passive: true })
    window.addEventListener('touchend', handleTouchEnd, { passive: true })
    window.addEventListener('touchcancel', handleTouchEnd, { passive: true })
    window.addEventListener('resize', handleResize)

    return () => {
      redrawRef.current = null
      if (frameId) window.cancelAnimationFrame(frameId)
      window.removeEventListener('pointermove', handlePointerMove)
      window.removeEventListener('pointerleave', handlePointerLeave)
      window.removeEventListener('touchstart', handleTouchMove)
      window.removeEventListener('touchmove', handleTouchMove)
      window.removeEventListener('touchend', handleTouchEnd)
      window.removeEventListener('touchcancel', handleTouchEnd)
      window.removeEventListener('resize', handleResize)
    }
  }, [])

  return <canvas ref={canvasRef} className="matrix-canvas" aria-hidden="true" />
}