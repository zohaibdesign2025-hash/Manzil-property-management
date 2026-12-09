import React from 'react';

interface ManzilLogoProps {
  variant: 'blue' | 'white';
  className?: string;
  alt?: string;
}

/**
 * Displays the official Manzil logo (cloud tower + MANZIL) matched to light
 * (blue logo) and dark/blue (white logo) surfaces at identical visual proportions.
 */
export const ManzilLogo: React.FC<ManzilLogoProps> = ({
  variant,
  className = 'h-11',
  alt = 'Manzil',
}) => {
  const isWhite = variant === 'white';

  return (
    <span
      className={`relative inline-block aspect-[123/106] shrink-0 overflow-hidden select-none ${
        isWhite ? 'drop-shadow-[0_1px_6px_rgba(24,12,54,0.35)]' : ''
      } ${className}`}
    >
      <img
        src={
          isWhite
            ? '/assets/aistudio/Manzil_Cloud_Tower_Logo_4c2259f1.png'
            : '/assets/aistudio/manzil_logo_transparent_9f6b6dbe.png'
        }
        alt={alt}
        draggable={false}
        className={
          isWhite
            ? 'pointer-events-none absolute -top-[20.252%] -left-[7.487%] h-[131.584%] w-[111.765%] max-w-none'
            : 'pointer-events-none h-full w-full object-contain'
        }
      />
    </span>
  );
};
