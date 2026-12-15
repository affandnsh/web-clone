import React from 'react';

/**
 * Lightweight, GPU-composited live ambient mesh gradient background.
 * Blends warm ivory, muted beige, soft mauve, and subtle soft taupe
 * using large diffused radial fields with zero full-viewport blur filters.
 */
export function AmbientMeshBackground() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-ivory"
    >
      {/* Base warm ivory to muted beige atmospheric wash */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(160deg, #F7F3EF 0%, #EFE8E1 46%, #E9DFD6 100%)',
        }}
      />

      {/* Large diffused soft mauve field — top-left to center */}
      <div
        className="ambient-field-1 absolute -left-[18%] -top-[16%] h-[78vh] w-[78vw] rounded-full"
        style={{
          background:
            'radial-gradient(circle at 42% 42%, rgba(185, 165, 181, 0.34) 0%, rgba(185, 165, 181, 0.14) 42%, rgba(185, 165, 181, 0) 72%)',
        }}
      />

      {/* Large diffused muted beige + warm ivory glow — right side */}
      <div
        className="ambient-field-2 absolute -right-[16%] top-[18%] h-[82vh] w-[74vw] rounded-full"
        style={{
          background:
            'radial-gradient(circle at 55% 48%, rgba(233, 223, 214, 0.85) 0%, rgba(201, 189, 181, 0.28) 45%, rgba(247, 243, 239, 0) 74%)',
        }}
      />

      {/* Subtle deep-mauve & soft-taupe ambient illumination — lower horizon */}
      <div
        className="ambient-field-3 absolute -bottom-[20%] left-[14%] h-[76vh] w-[80vw] rounded-full"
        style={{
          background:
            'radial-gradient(circle at 50% 55%, rgba(146, 125, 145, 0.18) 0%, rgba(201, 189, 181, 0.22) 40%, rgba(247, 243, 239, 0) 72%)',
        }}
      />
    </div>
  );
}
