'use client';

export function PerformanceFallback() {
  return (
    <div className="relative w-full h-full flex items-center justify-center pointer-events-none">
      <div className="relative w-64 h-64 md:w-80 md:h-80 flex items-center justify-center">
        {/* Outer pulsating ring */}
        <div className="absolute inset-0 rounded-full border border-cyan-500/30 animate-spin-slow" />
        <div className="absolute inset-4 rounded-full border border-purple-500/20 animate-reverse-spin" />
        <div className="absolute inset-12 rounded-full border border-dashed border-cyan-400/40 animate-spin" />
        
        {/* Core Glowing Orb */}
        <div className="w-24 h-24 rounded-full bg-gradient-to-tr from-cyan-500/20 via-purple-600/30 to-blue-500/20 blur-xl animate-pulse" />
        
        {/* Futuristic SVG Glyphs */}
        <svg className="w-28 h-28 text-cyan-400/70 animate-float" viewBox="0 0 100 100" fill="none">
          <polygon points="50,15 90,50 50,85 10,50" stroke="currentColor" strokeWidth="1.5" strokeDasharray="3 3" />
          <circle cx="50" cy="50" r="16" stroke="#A855F7" strokeWidth="1.5" />
          <circle cx="50" cy="50" r="4" fill="#00E5FF" />
        </svg>
      </div>
    </div>
  );
}
