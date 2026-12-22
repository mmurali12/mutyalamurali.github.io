"use client";

import React from "react";

// Deterministic values so server and client render the same markup (no Math.random)
const seeded = (i: number, n: number) => {
  const v = Math.sin(i * 12.9898 + n * 78.233) * 43758.5453;
  return v - Math.floor(v);
};

const PARTICLES = Array.from({ length: 24 }, (_, i) => ({
  left: (6 + seeded(i, 1) * 88).toFixed(1),
  size: (2 + seeded(i, 2) * 3).toFixed(1),
  duration: (10 + seeded(i, 3) * 10).toFixed(1),
  delay: (-seeded(i, 4) * 16).toFixed(1),
  drift: Math.round((seeded(i, 5) - 0.5) * 70),
  opacity: (0.35 + seeded(i, 6) * 0.5).toFixed(2),
}));

export function HeroAmbience() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
      <div className="hero-beam absolute top-[-20%] bottom-[-20%] w-[22%] bg-gradient-to-r from-transparent via-emerald/[0.12] to-transparent" />
      {PARTICLES.map((p, i) => (
        <span
          key={i}
          className="hero-dust absolute bottom-[-10px] rounded-full bg-emerald-bright"
          style={
            {
              left: `${p.left}%`,
              width: `${p.size}px`,
              height: `${p.size}px`,
              animationDuration: `${p.duration}s`,
              animationDelay: `${p.delay}s`,
              boxShadow: "0 0 8px 1px rgba(16,185,129,0.7)",
              "--dust-x": `${p.drift}px`,
              "--dust-o": p.opacity,
            } as React.CSSProperties
          }
        />
      ))}
    </div>
  );
}
