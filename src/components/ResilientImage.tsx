import React, { useState } from 'react';
import { UtensilsCrossed } from 'lucide-react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  objectPosition?: string;
  fallbackTitle?: string;
}

export const ResilientImage: React.FC<ResilientImageProps> = ({
  src,
  alt,
  className = '',
  objectPosition = '50% 50%',
  fallbackTitle,
}) => {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#141418] via-[#0D0D10] to-[#1A1610] text-center p-6 ${className}`}
        role="img"
        aria-label={alt}
      >
        <div className="w-10 h-10 rounded-full border border-[#D4AF37]/30 flex items-center justify-center mb-3 text-[#D4AF37]">
          <UtensilsCrossed className="w-4 h-4" />
        </div>
        <span className="font-serif text-base text-[#F4EFE6] tracking-wide">
          {fallbackTitle || alt}
        </span>
        <span className="text-[11px] text-[#A19B91] mt-1">SEVEN STAR Culinary House</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      style={{ objectPosition }}
      className={`object-cover ${className}`}
      loading="lazy"
    />
  );
};
