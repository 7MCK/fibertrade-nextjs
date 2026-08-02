// Abstract mark: a few crossing/interwoven thread-like strands, evoking
// filament yarn / staple fiber. Colors driven by theme tokens so a future
// brand refresh only needs to touch app/globals.css --copper / --ink.
export function FiberTradeMark({ size = 40, dark = false }: { size?: number; dark?: boolean }) {
  const strandA = dark ? '#FFFFFF' : '#241C18'
  const strandB = '#C2622D'
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg" fill="none">
      <path d="M6 10C6 10 18 10 18 24C18 38 30 38 30 38" stroke={strandA} strokeWidth="3.4" strokeLinecap="round" />
      <path d="M6 38C6 38 18 38 18 24C18 10 30 10 30 10" stroke={strandB} strokeWidth="3.4" strokeLinecap="round" />
      <path d="M24 6C24 6 42 6 42 24C42 42 24 42 24 42" stroke={strandB} strokeWidth="3.4" strokeLinecap="round" opacity="0.45" />
    </svg>
  )
}

export function FiberTradeWordmark({ dark = false, size = 22 }: { dark?: boolean; size?: number }) {
  const ink = dark ? '#FFFFFF' : '#241C18'
  const copper = '#C2622D'
  return (
    <span style={{ fontFamily: "'Sora', sans-serif", fontSize: size, letterSpacing: '-0.02em' }}>
      <span style={{ fontWeight: 700, color: ink }}>Fiber</span>
      <span style={{ fontWeight: 400, color: copper }}>Trade</span>
    </span>
  )
}

export function StrandIcon({ size = 24, color = '#C2622D' }: { size?: number; color?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg" fill="none">
      <path d="M6 10C6 10 18 10 18 24C18 38 30 38 30 38" stroke={color} strokeWidth="3.4" strokeLinecap="round" />
    </svg>
  )
}
