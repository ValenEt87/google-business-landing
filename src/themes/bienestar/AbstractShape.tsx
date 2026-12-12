// Composición abstracta para la portada cuando no hay foto.
// Usa el color principal y varía según el nombre, así dos sitios no quedan idénticos.

function hash(text: string) {
  let h = 0
  for (const ch of text) h = (h * 31 + ch.charCodeAt(0)) >>> 0
  return h
}

export default function AbstractShape({ seed }: { seed: string }) {
  const h = hash(seed)
  const variant = h % 3
  const rotate = (h % 40) - 20

  return (
    <svg viewBox="0 0 400 500" preserveAspectRatio="xMidYMid slice" className="h-full w-full" aria-hidden="true">
      <rect width="400" height="500" fill="var(--tb-primary-soft)" />
      <g transform={`rotate(${rotate} 200 250)`}>
        {variant === 0 && (
          <>
            <circle cx="140" cy="330" r="150" fill="var(--tb-primary)" opacity="0.9" />
            <circle cx="290" cy="170" r="95" fill="var(--tb-primary-mid)" />
            <circle cx="300" cy="380" r="40" fill="var(--tb-bg)" opacity="0.8" />
          </>
        )}
        {variant === 1 && (
          <>
            <path d="M60 420 C 40 250, 160 120, 280 140 C 380 160, 380 330, 300 400 C 230 460, 90 500, 60 420 Z" fill="var(--tb-primary)" opacity="0.9" />
            <circle cx="120" cy="140" r="70" fill="var(--tb-primary-mid)" />
          </>
        )}
        {variant === 2 && (
          <>
            <rect x="70" y="90" width="180" height="300" rx="90" fill="var(--tb-primary-mid)" />
            <rect x="170" y="170" width="170" height="260" rx="85" fill="var(--tb-primary)" opacity="0.9" />
            <circle cx="110" cy="420" r="34" fill="var(--tb-bg)" opacity="0.8" />
          </>
        )}
      </g>
    </svg>
  )
}
