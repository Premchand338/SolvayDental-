interface BrandLogoProps {
  variant?: 'light' | 'dark';
  size?: 'sm' | 'md';
}

/**
 * Creative geometric brand mark combining a stylized tooth silhouette,
 * a rising botanical leaf vein, and a confident smile curve.
 */
export default function BrandLogo({ variant = 'light', size = 'md' }: BrandLogoProps) {
  const isDarkSurface = variant === 'dark';
  const iconBox = size === 'sm' ? 'w-8 h-8' : 'w-9 h-9';
  const textSize = size === 'sm' ? 'text-lg' : 'text-[20px]';

  return (
    <span className="inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 select-none group">
      <span
        className={`${iconBox} rounded-[10px] inline-flex items-center justify-center shrink-0 transition-transform duration-300 ease-out group-hover:scale-105 ${
          isDarkSurface
            ? 'bg-[#6EE0A8] text-[#0B1D16]'
            : 'bg-[#0F291E] text-white shadow-xs'
        }`}
      >
        <svg
          viewBox="0 0 36 36"
          fill="none"
          aria-hidden="true"
          className="w-5 h-5"
        >
          {/* Minimalist precision tooth + leaf-crown crest */}
          <path
            d="M11.5 7.5C8.6 7.5 6.8 10 6.8 13.2C6.8 17.6 9.1 21.8 10.9 26.8C11.6 28.8 13.9 28.9 14.8 27L16.8 22.8C17.3 21.7 18.7 21.7 19.2 22.8L21.2 27C22.1 28.9 24.4 28.8 25.1 26.8C26.9 21.8 29.2 17.6 29.2 13.2C29.2 10 27.4 7.5 24.5 7.5C22.2 7.5 20.3 9 18 10.3C15.7 9 13.8 7.5 11.5 7.5Z"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* Radiant smile arc inside crown */}
          <path
            d="M13.2 15.2C14.7 17.1 21.3 17.1 22.8 15.2"
            stroke={isDarkSurface ? '#0B1D16' : '#6EE0A8'}
            strokeWidth="2.2"
            strokeLinecap="round"
          />
          {/* Precision sparkle dot at crown notch */}
          <circle
            cx="18"
            cy="6.5"
            r="1.6"
            fill={isDarkSurface ? '#0B1D16' : '#6EE0A8'}
          />
        </svg>
      </span>
      <span
        className={`font-editorial font-bold tracking-tight ${textSize} ${
          isDarkSurface ? 'text-white' : 'text-[#0E1713]'
        }`}
      >
        Solvay<span className={isDarkSurface ? 'text-[#6EE0A8]' : 'text-[#15803D]'}> Dental</span>
      </span>
    </span>
  );
}
