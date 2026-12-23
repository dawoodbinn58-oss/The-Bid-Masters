import React, { useState } from 'react';
import { ImagePlus } from 'lucide-react';

interface BrandLogoProps {
  variant?: 'navbar' | 'footer';
  className?: string;
}

/**
 * Dedicated logo placement for the user's official THE BID MASTERS logo.
 * Renders `/logo.jpeg` in its exact original proportions (`object-contain`, natural aspect ratio)
 * without generating, altering, or redesigning any logo artwork.
 */
export const BrandLogo: React.FC<BrandLogoProps> = ({ variant = 'navbar', className = '' }) => {
  const [logoMissing, setLogoMissing] = useState(false);

  const containerHeight = variant === 'navbar' ? 'h-12 md:h-14' : 'h-16 md:h-20';
  const isDarkSurface = variant === 'footer';

  if (!logoMissing) {
    return (
      <div className={`inline-flex items-center shrink-0 ${containerHeight} ${className}`}>
        <img
          src="/logo.jpeg"
          alt="THE BID MASTERS Official Logo"
          onError={() => setLogoMissing(true)}
          className="h-full w-auto max-w-[220px] object-contain object-left select-none"
        />
      </div>
    );
  }

  return (
    <div
      className={`inline-flex items-center gap-3 px-3.5 py-2 rounded-md border border-dashed shrink-0 transition-colors ${
        isDarkSurface
          ? 'border-[#D9AA32]/60 bg-[#102C55]/60 text-white'
          : 'border-[#061B3A]/25 bg-[#F5F7FA] text-[#061B3A]'
      } ${className}`}
      title="Place your official logo file at public/logo.jpeg"
    >
      <div
        className={`flex items-center justify-center w-9 h-9 rounded border ${
          isDarkSurface
            ? 'border-[#D9AA32]/40 bg-[#061B3A] text-[#D9AA32]'
            : 'border-[#D9AA32]/50 bg-white text-[#061B3A]'
        }`}
      >
        <ImagePlus className="w-4 h-4 text-[#D9AA32]" />
      </div>
      <div className="leading-tight text-left">
        <span
          className={`block font-serif-luxury text-base md:text-lg font-bold tracking-[0.12em] uppercase ${
            isDarkSurface ? 'text-white' : 'text-[#061B3A]'
          }`}
        >
          THE BID MASTERS
        </span>
        <span
          className={`block text-[10px] tracking-wider uppercase ${
            isDarkSurface ? 'text-[#D9AA32]' : 'text-[#102C55]/75'
          }`}
        >
          Official Logo Slot (public/logo.jpeg)
        </span>
      </div>
    </div>
  );
};
