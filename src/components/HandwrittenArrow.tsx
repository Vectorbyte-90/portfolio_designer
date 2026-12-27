interface HandwrittenArrowProps {
  variant?: 'hero' | 'cta' | 'about'
  className?: string
}

export function HandwrittenArrow({ variant = 'hero', className = '' }: HandwrittenArrowProps) {
  if (variant === 'cta') {
    return (
      <svg
        viewBox="0 0 280 220"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={className}
        aria-hidden="true"
      >
        {/* Fletching tail */}
        <path
          d="M170 28 L182 32 L173 41 M178 25 L190 29 L181 38"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Looping curve */}
        <path
          d="M188 30 C252 18, 272 78, 212 104 C172 122, 152 94, 186 84 C228 72, 248 158, 174 188 C126 208, 72 178, 24 186"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
        {/* Arrowhead */}
        <path
          d="M36 177 L21 186 L35 196"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    )
  }

  if (variant === 'about') {
    return (
      <svg
        viewBox="0 0 140 160"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={className}
        aria-hidden="true"
      >
        <path
          d="M108 18 C64 2, 18 32, 34 72 C46 102, 86 88, 76 62 C68 42, 22 52, 18 82 C14 112, 68 122, 92 146"
          stroke="currentColor"
          strokeWidth="1.4"
          strokeLinecap="round"
        />
        <path
          d="M80 146 L94 148 L92 134"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    )
  }

  return (
    <svg
      viewBox="0 0 92 118"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M14 14 C56 12, 76 42, 54 62 C40 74, 24 62, 34 50 C44 38, 76 54, 64 106"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      <path
        d="M57 96 L64 108 L73 98"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}
