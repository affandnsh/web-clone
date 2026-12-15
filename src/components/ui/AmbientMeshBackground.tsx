import React from 'react';

/**
 * Lightweight, GPU-composited live ambient mesh gradient background.
 * Uses sticky viewport locking inside the main page curtain so it flows
 * seamlessly behind all content and glides away cleanly over the parallax footer.
 */
export function AmbientMeshBackground() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none sticky top-0 -z-10 -mb-[100vh] h-screen w-full overflow-hidden rounded-b-[28px] bg-ivory sm:rounded-b-[40px]"
    >
      {/* Base Warm Ivory to Soft Blush atmospheric wash */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(155deg, #FAF0E6 0%, #F4E9E1 48%, #EEDFD8 100%)',
        }}
      />

      {/* Diffused Warm Ivory studio highlight — upper-left */}
      <div
        className="ambient-field-1 absolute -left-[18%] -top-[16%] h-[78vh] w-[78vw] rounded-full"
        style={{
          background:
            'radial-gradient(circle at 42% 42%, rgba(255, 251, 248, 0.85) 0%, rgba(238, 223, 216, 0.45) 42%, rgba(250, 240, 230, 0) 74%)',
        }}
      />

      {/* Diffused Muted Rose-Mauve ambient light field — upper-right & center */}
      <div
        className="ambient-field-2 absolute -right-[16%] top-[10%] h-[82vh] w-[78vw] rounded-full"
        style={{
          background:
            'radial-gradient(circle at 55% 45%, rgba(229, 201, 205, 0.62) 0%, rgba(216, 149, 155, 0.18) 44%, rgba(250, 240, 230, 0) 75%)',
        }}
      />

      {/* Soft Blush & Warm Sand ambient wash — lower horizon */}
      <div
        className="ambient-field-3 absolute -bottom-[20%] left-[10%] h-[76vh] w-[82vw] rounded-full"
        style={{
          background:
            'radial-gradient(circle at 50% 55%, rgba(229, 201, 205, 0.46) 0%, rgba(238, 223, 216, 0.36) 44%, rgba(250, 240, 230, 0) 74%)',
        }}
      />
    </div>
  );
}
