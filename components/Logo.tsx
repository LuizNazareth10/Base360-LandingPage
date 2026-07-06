export function Logo({ className = "" }: { className?: string }) {
  return (
    <div className={`flex items-center gap-2.5 ${className}`}>
      <span className="relative grid h-8 w-8 place-items-center">
        <svg viewBox="0 0 40 40" className="h-8 w-8">
          <defs>
            <linearGradient id="logoGrad" x1="0" y1="0" x2="40" y2="40">
              <stop offset="0%" stopColor="#8b5cff" />
              <stop offset="100%" stopColor="#22d3ee" />
            </linearGradient>
          </defs>
          {/* Orbit ring — the "360" motif */}
          <circle
            cx="20"
            cy="20"
            r="16"
            fill="none"
            stroke="url(#logoGrad)"
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeDasharray="70 30"
          />
          {/* Central hub */}
          <circle cx="20" cy="20" r="6.2" fill="url(#logoGrad)" />
          {/* Orbiting node */}
          <circle cx="36" cy="20" r="2.6" fill="#22d3ee" />
        </svg>
      </span>
      <span className="text-[19px] font-semibold tracking-tight text-fg font-display">
        Base<span className="gradient-text">360</span>
      </span>
    </div>
  );
}
