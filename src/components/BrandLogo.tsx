interface BrandLogoProps {
  tone?: 'light' | 'dark';
  className?: string;
}

export function BrandLogo({ tone = 'light', className = '' }: BrandLogoProps) {
  const textColor = tone === 'light' ? 'text-white' : 'text-[#06243D]';
  const strokeColor = tone === 'light' ? '#E6CF95' : '#0891B2';
  const accentColor = tone === 'light' ? '#22D3EE' : '#C8A24D';

  return (
    <span className={`inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 ${className}`}>
      <svg
        width="30"
        height="30"
        viewBox="0 0 36 36"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="shrink-0"
        aria-hidden="true"
      >
        <circle cx="18" cy="18" r="16.5" stroke={strokeColor} strokeWidth="1.25" opacity="0.85" />
        <path
          d="M9 19.5C12.2 14.5 17.5 12.2 22.8 14.5C24.8 15.4 26.2 16.9 27 18.2C25.8 19.9 24 21.8 21.4 22.4C17.2 23.3 12.8 22.1 9 19.5Z"
          stroke={strokeColor}
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
        <path
          d="M9 19.5L5.8 16.3M9 19.5L5.8 22.7"
          stroke={accentColor}
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        <circle cx="22.3" cy="17.5" r="1.2" fill={accentColor} />
        <path
          d="M11 26.2C13.8 27.6 22.2 27.6 25 26.2"
          stroke={accentColor}
          strokeWidth="1.2"
          strokeLinecap="round"
          opacity="0.8"
        />
      </svg>
      <span className={`font-display text-lg font-semibold tracking-tight ${textColor}`}>
        Sridhar Aquarium
      </span>
    </span>
  );
}
