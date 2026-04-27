type Props = {
  size?: number;
  showText?: boolean;
  variant?: 'navy' | 'white';
};

export default function Logo({ size = 44, showText = true, variant = 'navy' }: Props) {
  const stroke = variant === 'navy' ? '#0a1656' : '#ffffff';
  const accent = variant === 'navy' ? '#1d2aa3' : '#ffffff';
  const gold = '#f7b91e';

  return (
    <div className="flex items-center gap-3">
      <svg
        width={size}
        height={size}
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-label="Noble Group of Schools logo"
      >
        <path
          d="M32 3 L58 12 V32 C58 47 47 56 32 61 C17 56 6 47 6 32 V12 Z"
          fill={stroke}
          stroke={stroke}
          strokeWidth="1.5"
        />
        <path
          d="M32 9 L52 16 V32 C52 44 43 51 32 55 C21 51 12 44 12 32 V16 Z"
          fill="#fdf8e8"
        />
        <path
          d="M18 30 Q24 26 32 28 Q40 26 46 30 V42 Q40 38 32 40 Q24 38 18 42 Z"
          fill={accent}
        />
        <line x1="32" y1="28" x2="32" y2="40" stroke="#fdf8e8" strokeWidth="1.4" />
        <path
          d="M32 13 L33.6 17 L37.8 17.4 L34.7 20.3 L35.6 24.5 L32 22.4 L28.4 24.5 L29.3 20.3 L26.2 17.4 L30.4 17 Z"
          fill={gold}
        />
        <path d="M16 47 L32 50 L48 47 L46 56 L32 53 L18 56 Z" fill={gold} />
        <text
          x="32"
          y="54"
          textAnchor="middle"
          fontSize="6"
          fontWeight="700"
          fill={stroke}
          fontFamily="serif"
        >
          NOBLE
        </text>
      </svg>
      {showText && (
        <div className="leading-tight">
          <div
            className={`font-display text-base sm:text-lg font-bold tracking-tight ${
              variant === 'navy' ? 'text-navy-900' : 'text-white'
            }`}
          >
            Noble
          </div>
          <div
            className={`text-[9px] sm:text-[10px] font-semibold tracking-[0.18em] uppercase ${
              variant === 'navy' ? 'text-brand-700' : 'text-white/80'
            }`}
          >
            Group of Schools
          </div>
        </div>
      )}
    </div>
  );
}
