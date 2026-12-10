import React, { useState } from 'react';

interface CoffeeImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
  fallbackSubtitle?: string;
}

export const CoffeeImage: React.FC<CoffeeImageProps> = ({
  src,
  alt,
  className = '',
  fallbackTitle = 'Aurora Torrefação',
  fallbackSubtitle = 'Cerrado Mineiro · 100% Arábica',
}) => {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        className={`w-full h-full flex flex-col items-center justify-center p-6 text-center bg-gradient-to-br from-[#2B201B] via-[#3A2820] to-[#1F1713] text-[#F7F3EE] ${className}`}
        role="img"
        aria-label={alt}
      >
        <svg
          width="48"
          height="48"
          viewBox="0 0 64 64"
          fill="none"
          aria-hidden="true"
          className="mb-3 text-[#D99B52]"
        >
          <ellipse
            cx="32"
            cy="32"
            rx="18"
            ry="24"
            transform="rotate(-18 32 32)"
            stroke="currentColor"
            strokeWidth="2.2"
          />
          <path
            d="M25 12 C28 24, 36 40, 39 52"
            stroke="#C25934"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
        </svg>
        <p className="font-serif text-base font-semibold text-[#F7F3EE]">
          {fallbackTitle}
        </p>
        <p className="text-xs text-[#EFE8DF]/70 mt-1">{fallbackSubtitle}</p>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      loading="lazy"
      onError={() => setHasError(true)}
      className={className}
    />
  );
};
