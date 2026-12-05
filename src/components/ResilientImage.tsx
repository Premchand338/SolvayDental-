import { useState } from 'react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackLabel?: string;
  loading?: 'eager' | 'lazy';
}

export default function ResilientImage({
  src,
  alt,
  className = '',
  fallbackLabel,
  loading = 'lazy',
}: ResilientImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#F2F5F2] via-[#E8EFEA] to-[#DCE6DF] text-[#2D5A47] p-6 text-center ${className}`}
      >
        <svg
          width="44"
          height="44"
          viewBox="0 0 48 48"
          fill="none"
          aria-hidden="true"
          className="mb-3 opacity-70"
        >
          <path
            d="M16 10C11.5 10 8 13.8 8 18.8C8 24.5 11.4 30.2 13.8 36.2C14.8 38.7 17.6 39 18.8 36.7L21.8 30.5C22.7 28.6 25.3 28.6 26.2 30.5L29.2 36.7C30.4 39 33.2 38.7 34.2 36.2C36.6 30.2 40 24.5 40 18.8C40 13.8 36.5 10 32 10C28.8 10 26.3 11.8 24 13.4C21.7 11.8 19.2 10 16 10Z"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
        <span className="font-editorial text-base text-[#171D1A]">
          {fallbackLabel || alt}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
