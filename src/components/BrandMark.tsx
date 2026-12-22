interface BrandMarkProps {
  className?: string;
}

// Shield (security) with an "M" drawn as a graph: three nodes joined by lines
export function BrandMark({ className }: BrandMarkProps) {
  return (
    <svg viewBox="0 0 40 40" fill="none" aria-hidden="true" className={className}>
      <defs>
        <linearGradient id="brand-mark-gold" x1="8" y1="2" x2="32" y2="38" gradientUnits="userSpaceOnUse">
          <stop stopColor="#F7E7C4" />
          <stop offset="0.5" stopColor="#D4AF37" />
          <stop offset="1" stopColor="#86632F" />
        </linearGradient>
      </defs>
      <path
        d="M20 2.5 34.5 8v11c0 9-6.2 15.4-14.5 18.5C11.7 34.4 5.5 28 5.5 19V8L20 2.5Z"
        fill="rgba(16,185,129,0.1)"
        stroke="url(#brand-mark-gold)"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <path
        d="M12.5 26V14.5L20 22l7.5-7.5V26"
        stroke="#34D399"
        strokeWidth="2.3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="12.5" cy="14.5" r="1.7" fill="#D4AF37" />
      <circle cx="27.5" cy="14.5" r="1.7" fill="#D4AF37" />
      <circle cx="20" cy="22" r="1.9" fill="#F7E7C4" className="motion-safe:animate-pulse" />
    </svg>
  );
}
