import React from 'react';

/**
 * Clean Chhath Puja Hero Ambient Glow Background
 * Provides dark ambient lighting and golden vignette overlays without any image plane.
 */
export const ChhathGhatHeroBackground: React.FC = () => {
  return (
    <div
      aria-hidden="true"
      className="absolute inset-0 w-full h-full overflow-hidden pointer-events-none select-none z-0"
    >
      {/* Ambient Lighting & Vignette Overlays */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#09070a] via-[#09070a]/90 to-[#09070a]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(234,88,12,0.28)_0%,transparent_75%)]" />
    </div>
  );
};

export default ChhathGhatHeroBackground;

