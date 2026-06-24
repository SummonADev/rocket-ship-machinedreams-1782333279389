interface RocketSVGProps {
  size?: number
  showFlame?: boolean
  className?: string
}

export default function RocketSVG({ size = 120, showFlame = true, className = '' }: RocketSVGProps) {
  return (
    <svg
      width={size}
      height={size * 1.8}
      viewBox="0 0 100 180"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      {/* Body */}
      <ellipse cx="50" cy="80" rx="22" ry="50" fill="#e2e8f0" />
      {/* Nose cone */}
      <path d="M50 15 C35 35 28 55 28 80 L72 80 C72 55 65 35 50 15Z" fill="#fc8181" />
      {/* Window */}
      <circle cx="50" cy="72" r="10" fill="#63b3ed" opacity="0.9" />
      <circle cx="50" cy="72" r="7" fill="#bee3f8" opacity="0.6" />
      <circle cx="47" cy="69" r="2" fill="white" opacity="0.8" />
      {/* Left fin */}
      <path d="M28 100 L15 125 L28 118Z" fill="#fc8181" />
      {/* Right fin */}
      <path d="M72 100 L85 125 L72 118Z" fill="#fc8181" />
      {/* Engine nozzle */}
      <rect x="38" y="128" width="24" height="12" rx="4" fill="#718096" />
      {/* Flame */}
      {showFlame && (
        <g className="flame-anim" style={{ transformOrigin: '50px 145px' }}>
          <ellipse cx="50" cy="150" rx="10" ry="18" fill="#f6ad55" opacity="0.95" />
          <ellipse cx="50" cy="152" rx="6" ry="12" fill="#fc8181" opacity="0.85" />
          <ellipse cx="50" cy="154" rx="3" ry="8" fill="white" opacity="0.7" />
        </g>
      )}
    </svg>
  )
}