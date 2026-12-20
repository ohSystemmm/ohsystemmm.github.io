import { useEffect, useRef } from 'react'

const INTERACTIVE_SELECTOR = 'a, button, [role="button"], summary, label[for], select, input[type="submit"], input[type="button"], input[type="checkbox"], input[type="radio"]'
const TEXT_SELECTOR = 'input[type="text"], input[type="email"], input[type="search"], input[type="password"], input[type="url"], input[type="tel"], input[type="number"], input:not([type]), textarea, [contenteditable="true"]'

const TRAIL_LIFETIME_MS = 240
const MAX_TRAIL_POINTS = 28

const TRAIL_COLORS_DARK = {
  default: [255, 255, 255],
  interactive: [56, 189, 248],
  pressed: [225, 29, 72],
}

const TRAIL_COLORS_LIGHT = {
  default: [15, 23, 42],
  interactive: [2, 132, 199],
  pressed: [220, 38, 38],
}

function getCursorState(target) {
  if (!(target instanceof Element)) return 'default'
  if (target.closest(TEXT_SELECTOR)) return 'text'
  if (target.closest(INTERACTIVE_SELECTOR)) return 'interactive'
  return 'default'
}

function isInsideScrollable(target) {
  let el = target instanceof Element ? target : null
  while (el && el !== document.body && el !== document.documentElement) {
    const style = window.getComputedStyle(el)
    const canScrollY = (style.overflowY === 'auto' || style.overflowY === 'scroll') && el.scrollHeight > el.clientHeight + 1
    const canScrollX = (style.overflowX === 'auto' || style.overflowX === 'scroll') && el.scrollWidth > el.clientWidth + 1
    if (canScrollY || canScrollX) return true
    el = el.parentElement
  }
  return false
}

export default function CustomCursor() {
  const dotRef = useRef(null)
  const reticleRef = useRef(null)
  const canvasRef = useRef(null)

  useEffect(() => {
    const finePointerQuery = window.matchMedia('(hover: hover) and (pointer: fine)')
    const hasFinePointer = finePointerQuery.matches

    const reduceMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
    const root = document.documentElement
    if (hasFinePointer) {
      root.classList.add('has-custom-cursor')
    }

    const canvas = canvasRef.current
    const ctx = canvas ? canvas.getContext('2d') : null

    let vw = window.innerWidth
    let vh = window.innerHeight
    let dpr = Math.min(window.devicePixelRatio || 1, 2)

    const resizeCanvas = () => {
      if (!canvas || !ctx) return
      vw = window.innerWidth
      vh = window.innerHeight
      dpr = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = Math.round(vw * dpr)
      canvas.height = Math.round(vh * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    resizeCanvas()

    let mouseX = vw / 2
    let mouseY = vh / 2
    let ringX = mouseX
    let ringY = mouseY
    let visible = false
    let pressed = false
    let state = 'default'
    let lastTarget = null
    let lastVisible = ''
    let lastPressed = ''
    let lastState = ''
    let rafId = 0
    let lastTime = 0
    let canvasCleared = true
    let touchFading = false
    let touchSuppressed = false

    const trail = []

    const applyState = () => {
      const dot = dotRef.current
      const reticle = reticleRef.current
      if (!dot || !reticle) return

      const vis = visible ? 'true' : 'false'
      const press = pressed ? 'true' : 'false'

      if (vis !== lastVisible) {
        dot.dataset.visible = vis
        reticle.dataset.visible = vis
        lastVisible = vis
      }
      if (press !== lastPressed) {
        dot.dataset.pressed = press
        reticle.dataset.pressed = press
        lastPressed = press
      }
      if (state !== lastState) {
        dot.dataset.state = state
        reticle.dataset.state = state
        lastState = state
      }
    }

    const updateDotPosition = () => {
      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0)`
      }
    }

    const updateReticlePosition = () => {
      if (reticleRef.current) {
        reticleRef.current.style.transform = `translate3d(${ringX}px, ${ringY}px, 0)`
      }
    }

    const clearCanvas = () => {
      if (!ctx || canvasCleared) return
      ctx.clearRect(0, 0, vw, vh)
      canvasCleared = true
    }

    const drawTrail = (now) => {
      if (!ctx) return false

      while (trail.length > 0 && now - trail[0].t > TRAIL_LIFETIME_MS) {
        trail.shift()
      }

      if ((!visible && !touchFading) || state === 'text' || trail.length < 2) {
        if (trail.length === 0) touchFading = false
        clearCanvas()
        return false
      }

      ctx.clearRect(0, 0, vw, vh)
      canvasCleared = false

      const palette = root.dataset.theme === 'light' ? TRAIL_COLORS_LIGHT : TRAIL_COLORS_DARK
      const [r, g, b] = pressed
        ? palette.pressed
        : state === 'interactive'
          ? palette.interactive
          : palette.default

      ctx.lineCap = 'round'
      ctx.lineJoin = 'round'

      const len = trail.length
      for (let i = 1; i < len; i++) {
        const p0 = trail[i - 1]
        const p1 = trail[i]
        const age = now - p1.t
        const life = Math.max(0, 1 - age / TRAIL_LIFETIME_MS)
        const eased = life * life
        const posRatio = i / (len - 1)
        const alpha = eased * posRatio * 0.42
        if (alpha < 0.008) continue

        const width = 0.6 + eased * posRatio * (state === 'interactive' ? 6.2 : 4.8)

        const prev = i >= 2 ? trail[i - 2] : p0
        const mx0 = (prev.x + p0.x) * 0.5
        const my0 = (prev.y + p0.y) * 0.5
        const mx1 = (p0.x + p1.x) * 0.5
        const my1 = (p0.y + p1.y) * 0.5

        ctx.beginPath()
        if (i === len - 1) {
          ctx.moveTo(mx0, my0)
          ctx.quadraticCurveTo(p0.x, p0.y, p1.x, p1.y)
        } else {
          ctx.moveTo(mx0, my0)
          ctx.quadraticCurveTo(p0.x, p0.y, mx1, my1)
        }
        ctx.strokeStyle = `rgba(${r}, ${g}, ${b}, ${alpha.toFixed(3)})`
        ctx.lineWidth = width
        ctx.stroke()
      }

      return true
    }

    const pushTrailPoint = (x, y, now) => {
      const last = trail[trail.length - 1]
      if (last) {
        const dx = x - last.x
        const dy = y - last.y
        if (dx * dx + dy * dy < 4) return
      }
      trail.push({ x, y, t: now })
      if (trail.length > MAX_TRAIL_POINTS) {
        trail.shift()
      }
    }

    const tick = (now) => {
      if (reduceMotionQuery.matches) {
        if (hasFinePointer) {
          ringX = mouseX
          ringY = mouseY
          updateReticlePosition()
        }
        trail.length = 0
        touchFading = false
        clearCanvas()
        rafId = 0
        return
      }

      const dt = lastTime ? Math.min((now - lastTime) / 1000, 0.05) : 1 / 60
      lastTime = now

      let active = false
      if (hasFinePointer) {
        const ringFactor = 1 - Math.exp(-28 * dt)
        ringX += (mouseX - ringX) * ringFactor
        ringY += (mouseY - ringY) * ringFactor

        active = Math.abs(mouseX - ringX) >= 0.25 || Math.abs(mouseY - ringY) >= 0.25
        if (!active) {
          ringX = mouseX
          ringY = mouseY
        }
        updateReticlePosition()
      }

      if (drawTrail(now)) {
        active = true
      }

      if (active) {
        rafId = window.requestAnimationFrame(tick)
      } else {
        rafId = 0
        lastTime = 0
      }
    }

    const scheduleTick = () => {
      if (!rafId) {
        lastTime = 0
        rafId = window.requestAnimationFrame(tick)
      }
    }

    const handlePointerMove = (e) => {
      if (e.pointerType === 'touch') return
      const now = performance.now()
      mouseX = e.clientX
      mouseY = e.clientY

      updateDotPosition()

      if (!visible) {
        visible = true
        touchFading = false
        ringX = mouseX
        ringY = mouseY
        trail.length = 0
        pushTrailPoint(mouseX, mouseY, now)
        updateReticlePosition()
        applyState()
        return
      }

      if (e.target !== lastTarget) {
        lastTarget = e.target
        state = getCursorState(e.target)
        applyState()
      }

      if (reduceMotionQuery.matches) {
        ringX = mouseX
        ringY = mouseY
        updateReticlePosition()
      } else {
        if (state !== 'text') {
          pushTrailPoint(mouseX, mouseY, now)
        } else {
          trail.length = 0
        }
        scheduleTick()
      }
    }

    const handlePointerDown = (e) => {
      if (e.pointerType === 'touch') return
      pressed = true
      applyState()
      scheduleTick()
    }

    const handlePointerUp = () => {
      if (!pressed) return
      pressed = false
      applyState()
      scheduleTick()
    }

    const handlePointerLeave = () => {
      visible = false
      pressed = false
      touchFading = false
      lastTarget = null
      trail.length = 0
      clearCanvas()
      applyState()
    }

    const handleTouchStart = (e) => {
      if (reduceMotionQuery.matches || e.touches.length === 0) return
      if (isInsideScrollable(e.target)) {
        touchSuppressed = true
        touchFading = false
        trail.length = 0
        clearCanvas()
        return
      }
      touchSuppressed = false
      const touch = e.touches[0]
      const now = performance.now()
      state = getCursorState(e.target)
      pressed = false
      touchFading = true
      trail.length = 0
      if (state !== 'text') {
        pushTrailPoint(touch.clientX, touch.clientY, now)
      }
      scheduleTick()
    }

    const handleTouchMove = (e) => {
      if (reduceMotionQuery.matches || touchSuppressed || e.touches.length === 0) return
      const touch = e.touches[0]
      const now = performance.now()
      touchFading = true
      if (state !== 'text') {
        pushTrailPoint(touch.clientX, touch.clientY, now)
        scheduleTick()
      }
    }

    const handleTouchEnd = () => {
      touchSuppressed = false
      if (trail.length > 0) {
        touchFading = true
        scheduleTick()
      }
    }

    const handleTouchCancel = () => {
      touchSuppressed = false
      touchFading = false
      trail.length = 0
      clearCanvas()
    }

    const handleScroll = () => {
      if (!touchFading) return
      touchSuppressed = true
      touchFading = false
      trail.length = 0
      clearCanvas()
    }

    window.addEventListener('resize', resizeCanvas, { passive: true })
    window.addEventListener('scroll', handleScroll, { capture: true, passive: true })
    window.addEventListener('touchstart', handleTouchStart, { passive: true })
    window.addEventListener('touchmove', handleTouchMove, { passive: true })
    window.addEventListener('touchend', handleTouchEnd, { passive: true })
    window.addEventListener('touchcancel', handleTouchCancel, { passive: true })

    if (hasFinePointer) {
      window.addEventListener('pointermove', handlePointerMove, { passive: true })
      window.addEventListener('pointerdown', handlePointerDown, { passive: true })
      window.addEventListener('pointerup', handlePointerUp, { passive: true })
      document.addEventListener('mouseleave', handlePointerLeave)
      window.addEventListener('blur', handlePointerLeave)
    }

    return () => {
      if (hasFinePointer) {
        root.classList.remove('has-custom-cursor')
        window.removeEventListener('pointermove', handlePointerMove)
        window.removeEventListener('pointerdown', handlePointerDown)
        window.removeEventListener('pointerup', handlePointerUp)
        document.removeEventListener('mouseleave', handlePointerLeave)
        window.removeEventListener('blur', handlePointerLeave)
      }
      if (rafId) window.cancelAnimationFrame(rafId)
      window.removeEventListener('resize', resizeCanvas)
      window.removeEventListener('scroll', handleScroll, { capture: true })
      window.removeEventListener('touchstart', handleTouchStart)
      window.removeEventListener('touchmove', handleTouchMove)
      window.removeEventListener('touchend', handleTouchEnd)
      window.removeEventListener('touchcancel', handleTouchCancel)
    }
  }, [])

  return (
    <div className="custom-cursor-layer" aria-hidden="true">
      <canvas ref={canvasRef} className="cursor-trail-canvas" />
      <div ref={reticleRef} className="cursor-reticle" data-visible="false" data-state="default" data-pressed="false">
        <span className="cursor-reticle-ring" />
      </div>
      <div ref={dotRef} className="cursor-dot" data-visible="false" data-state="default" data-pressed="false">
        <span className="cursor-dot-core" />
      </div>
    </div>
  )
}
