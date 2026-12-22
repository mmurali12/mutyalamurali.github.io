"use client";

import { useEffect, useRef, useState } from "react";
import { animate, useInView, useReducedMotion } from "framer-motion";
import { portfolioData } from "@/data/portfolio";

function formatNumber(value: number, decimals: number) {
  return value.toLocaleString("en-US", {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });
}

function CountUp({
  value,
  decimals,
  prefix = "",
  suffix,
}: {
  value: number;
  decimals: number;
  prefix?: string;
  suffix: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const reduceMotion = useReducedMotion();
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!inView) return;
    if (reduceMotion) {
      setDisplay(value);
      return;
    }
    const controls = animate(0, value, {
      duration: 2,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (latest) => setDisplay(latest),
    });
    return () => controls.stop();
  }, [inView, reduceMotion, value]);

  return (
    <span ref={ref}>
      <span aria-hidden="true">
        {prefix}
        {formatNumber(display, decimals)}
        {suffix}
      </span>
      <span className="sr-only">
        {prefix === "~" ? "approximately " : prefix}
        {formatNumber(value, decimals)}
        {suffix}
      </span>
    </span>
  );
}

export function ImpactSection() {
  return (
    <section
      id="impact"
      className="relative px-6 sm:px-12 lg:px-20 py-16 lg:py-20 bg-panel border-t border-edge/25"
    >
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center space-x-4 mb-10">
          <span className="text-[11px] font-medium tracking-[0.35em] uppercase text-gold">
            RESULTS / BY THE NUMBERS
          </span>
          <div className="w-20 h-[1px] bg-gradient-to-r from-gold/80 via-edge/40 to-transparent" />
        </div>

        <div className="space-y-10">
          {portfolioData.impactGroups.map((group, groupIndex) => {
            const isCurrent = groupIndex === 0;
            return (
              <div key={group.title}>
                <div className="flex items-center gap-3 mb-3">
                  {group.badge && (
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 border border-gold/50 bg-gold/10 font-mono-tech text-[11px] tracking-[0.2em] text-champagne">
                      <span className="w-1.5 h-1.5 rounded-full bg-success" aria-hidden="true" />
                      {group.badge}
                    </span>
                  )}
                  <h3 className="font-mono-tech text-[11px] uppercase tracking-[0.22em] text-cream">
                    {group.title}
                  </h3>
                </div>

                <div
                  className={`grid grid-cols-2 lg:grid-cols-4 gap-px border ${
                    isCurrent
                      ? "bg-gold/30 border-gold/40 shadow-[0_0_40px_rgba(212,175,55,0.08)]"
                      : "bg-edge/25 border-edge/25"
                  }`}
                >
                  {group.stats.map((stat) => (
                    <div key={stat.label} className="bg-surface p-6 sm:p-8 flex flex-col">
                      <div className="font-display text-4xl sm:text-5xl lg:text-6xl leading-none tracking-tight text-transparent bg-clip-text bg-gradient-to-b from-[#F7E7C4] via-[#C99E5D] to-bronze">
                        <CountUp
                          value={stat.value}
                          decimals={stat.decimals}
                          prefix={stat.prefix}
                          suffix={stat.suffix}
                        />
                      </div>
                      <div className="mt-4 text-sm sm:text-[15px] font-semibold text-ivory leading-snug">
                        {stat.label}
                      </div>
                      <div className="mt-1.5 text-[11px] font-mono-tech tracking-wide text-bronze leading-relaxed">
                        {stat.context}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        <p className="mt-5 text-[11px] font-light text-muted">
          Figures come from my resume and are tied to the roles where I delivered them. A ~ marks an approximate value; hours saved is an estimate.
        </p>
      </div>
    </section>
  );
}
