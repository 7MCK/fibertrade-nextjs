// "Twisted Pair" mark — two interwoven strands crossing at each end,
// evoking twisted fiber/yarn. Colors driven by the Sky Blue brand system
// (app/globals.css --copper/--ink and companion --sky-2/--sky-3 tokens).
// Light-background version: Sky Blue + Ink Navy strands, Ink Navy end-dots.
// Dark-background/reversed version: Sky 2 + white strands, Sky 3 end-dots.
export function FiberTradeMark({ size = 40, dark = false }: { size?: number; dark?: boolean }) {
  const strandA = dark ? '#4FA8E8' : '#1E9BE9' // Sky 2 on dark / Sky Blue on light
  const strandB = dark ? '#ffffff' : '#0E2240' // white on dark / Ink Navy on light
  const dot = dark ? '#7CC3F5' : '#0E2240' // Sky 3 on dark / Ink Navy on light
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 120 120"
      xmlns="http://www.w3.org/2000/svg"
      aria-label={dark ? 'Twisted pair reversed' : 'Twisted pair'}
    >
      <g fill="none" strokeWidth={9} strokeLinecap="round">
        <path d="M24 60 C40 42 56 42 60 60 C64 78 80 78 96 60" stroke={strandA} />
        <path d="M24 60 C40 78 56 78 60 60 C64 42 80 42 96 60" stroke={strandB} />
      </g>
      <circle cx={24} cy={60} r={6.5} fill={dot} />
      <circle cx={96} cy={60} r={6.5} fill={dot} />
    </svg>
  )
}

// Icon-only tile version — rounded square background, used for favicon/app icon.
export function FiberTradeIconTile({ size = 56 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg" aria-label="FiberTrade">
      <rect width={120} height={120} rx={26} fill="#0E2240" />
      <g fill="none" strokeWidth={9} strokeLinecap="round">
        <path d="M28 60 C42 44 56 44 60 60 C64 76 78 76 92 60" stroke="#1E9BE9" />
        <path d="M28 60 C42 76 56 76 60 60 C64 44 78 44 92 60" stroke="#ffffff" />
      </g>
    </svg>
  )
}

export function FiberTradeWordmark({ dark = false, size = 22 }: { dark?: boolean; size?: number }) {
  const trade = dark ? '#FFFFFF' : '#0E2240'
  const fiber = dark ? '#4FA8E8' : '#1E9BE9'
  return (
    <span style={{ fontFamily: "'Sora', sans-serif", fontSize: size, letterSpacing: '-0.02em' }}>
      <span style={{ fontWeight: 700, color: fiber }}>Fiber</span>
      <span style={{ fontWeight: 400, color: trade }}>Trade</span>
    </span>
  )
}

export function StrandIcon({ size = 24, color = '#1E9BE9' }: { size?: number; color?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg" fill="none">
      <path d="M24 60 C40 42 56 42 60 60 C64 78 80 78 96 60" stroke={color} strokeWidth={9} strokeLinecap="round" />
    </svg>
  )
}
