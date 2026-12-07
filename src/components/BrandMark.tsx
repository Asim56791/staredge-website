import React from 'react';

interface BrandMarkProps {
  variant?: 'light' | 'dark' | 'official-badge';
  showFullTitle?: boolean;
  className?: string;
}

/**
 * STAREDGE official logo integration:
 * - 'official-badge': displays the original extracted STAREDGE company logo (p01_03.jpg)
 *   seamlessly blended onto warm ivory or housed in an architectural ivory seal.
 * - 'light' / 'dark': precision vector star mark faithfully matching the faceted
 *   vermilion-orange & charcoal star emblem from the PDF profile, paired with typography.
 */
export const BrandMark: React.FC<BrandMarkProps> = ({
  variant = 'dark',
  showFullTitle = false,
  className = '',
}) => {
  if (variant === 'official-badge') {
    return (
      <div className={`inline-flex items-center ${className}`}>
        <img
          src="/assets/staredge-logo.jpg"
          alt="STAREDGE Infrastructure & Construction Pvt Ltd Official Logo"
          className="h-14 w-auto object-contain mix-blend-multiply select-none"
          draggable={false}
        />
      </div>
    );
  }

  const primaryText = variant === 'light' ? 'text-[#F5F3ED]' : 'text-[#171917]';
  const secondaryText = variant === 'light' ? 'text-[#C7C5BC]' : 'text-[#525752]';
  const darkFacet = variant === 'light' ? '#F5F3ED' : '#171917';
  const darkFacetShadow = variant === 'light' ? '#D6D3C9' : '#2C2F2C';

  return (
    <div className={`inline-flex items-center gap-3.5 select-none ${className}`}>
      {/* Faceted Star Emblem faithfully derived from STAREDGE PDF logo */}
      <svg
        viewBox="0 0 64 64"
        className="w-9 h-9 shrink-0"
        aria-hidden="true"
      >
        {/* Top-left / core vermilion-red facets */}
        <polygon points="32,4 25,24 32,33" fill="#E04322" />
        <polygon points="8,24 25,24 32,33" fill="#C8381B" />
        <polygon points="8,24 21,37 32,33" fill="#9E1B16" />
        <polygon points="32,33 44,54 34,42" fill="#E04322" />
        {/* Architectural dark/ivory right & diagonal sweeping facets */}
        <polygon points="32,4 39,24 32,33" fill={darkFacet} />
        <polygon points="39,24 52,24 32,33" fill={darkFacetShadow} />
        <polygon points="58,18 35,36 16,58 24,39" fill={darkFacet} />
        <polygon points="10,29 21,40 12,51 24,41" fill={darkFacetShadow} />
      </svg>

      <div className="flex flex-col leading-none">
        <span
          className={`font-sans text-[15px] font-semibold tracking-[0.22em] uppercase ${primaryText}`}
        >
          STAREDGE
        </span>
        {showFullTitle && (
          <span
            className={`mt-1 font-mono-tech text-[9.5px] tracking-[0.16em] uppercase ${secondaryText}`}
          >
            Infrastructure &amp; Construction (Pvt) Ltd
          </span>
        )}
      </div>
    </div>
  );
};
