export default function BannerHud() {
  const dots = []
  const cols = 10
  const rows = 8
  for (let r = 0; r < rows; r += 1) {
    for (let c = 0; c < cols; c += 1) {
      if (c >= r) {
        dots.push({
          cx: 12 + c * 15,
          cy: 10 + r * 15,
          key: `${r}-${c}`,
        })
      }
    }
  }

  return (
    <>
      <svg className="hero-waves" viewBox="0 0 1440 800" preserveAspectRatio="none" aria-hidden="true">
        <path d="M-30 90 C 90 190, 140 280, 60 410 C -10 520, 120 650, 210 820 L -40 820 Z" fill="var(--wave-stroke)" />
        <path d="M-20 150 C 120 260, 175 350, 95 470 C 25 575, 165 690, 250 820" fill="none" stroke="var(--wave-stroke)" strokeWidth="1.5" />
        <path d="M1470 0 L 1180 0 C 1100 120, 1170 220, 1290 270 C 1390 315, 1340 480, 1365 610 C 1385 710, 1420 770, 1470 820 Z" fill="var(--wave-stroke)" />
        <path d="M1230 0 C 1150 115, 1205 215, 1320 265 C 1410 305, 1370 465, 1395 605" fill="none" stroke="var(--wave-stroke)" strokeWidth="1.5" />
      </svg>

      <svg className="hud-circles" width="176" height="34" viewBox="0 0 176 34" aria-hidden="true">
        {[0, 1, 2, 3, 4, 5].map((i) => {
          const cx = 14 + i * 28
          return (
            <g key={i}>
              <circle cx={cx + 2} cy="19" r="9" fill="none" stroke="var(--hud-wire)" strokeWidth="1.2" />
              <circle cx={cx} cy="15" r="9" fill="var(--hud-stroke)" />
            </g>
          )
        })}
      </svg>

      <svg className="hud-halftone" width="168" height="136" viewBox="0 0 168 136" aria-hidden="true">
        {dots.map((dot) => (
          <circle key={dot.key} cx={dot.cx} cy={dot.cy} r="2.4" fill="var(--hud-stroke)" opacity="0.88" />
        ))}
      </svg>

      <svg className="hud-corner-ticks" width="170" height="145" viewBox="0 0 170 145" aria-hidden="true">
        {[0, 1, 2, 3, 4, 5].map((i) => {
          const y = 14 + i * 10
          return (
            <line key={`v-${i}`} x1="4" y1={y + 6} x2="14" y2={y} stroke="var(--hud-wire)" strokeWidth="1.2" />
          )
        })}
        <polyline points="16,4 16,126 144,126 164,142" fill="none" stroke="var(--hud-wire)" strokeWidth="1.3" />
        {[0, 1, 2, 3, 4, 5].map((i) => {
          const x = 86 + i * 11
          return (
            <line key={`h-${i}`} x1={x} y1="140" x2={x + 9} y2="131" stroke="var(--hud-wire)" strokeWidth="1.2" />
          )
        })}
      </svg>

      <svg className="hud-triangles" width="196" height="48" viewBox="0 0 196 48" aria-hidden="true">
        <polygon points="24,8 44,42 4,42" fill="var(--hud-stroke)" />
        <polygon points="29,4 49,38 9,38" fill="none" stroke="var(--hud-wire)" strokeWidth="1.2" />
        <polygon points="72,42 52,8 92,8" fill="var(--hud-stroke)" />
        <polygon points="77,38 57,4 97,4" fill="none" stroke="var(--hud-wire)" strokeWidth="1.2" />
        <polygon points="120,8 140,42 100,42" fill="var(--hud-stroke)" />
        <polygon points="125,4 145,38 105,38" fill="none" stroke="var(--hud-wire)" strokeWidth="1.2" />
        <polygon points="168,42 148,8 188,8" fill="var(--hud-stroke)" />
        <polygon points="173,38 153,4 193,4" fill="none" stroke="var(--hud-wire)" strokeWidth="1.2" />
      </svg>
    </>
  )
}
