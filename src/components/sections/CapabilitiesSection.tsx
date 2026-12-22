"use client";

import { Cloud, Cpu, GitBranch, Layers3, LockKeyhole, Shield } from "lucide-react";
import { portfolioData } from "@/data/portfolio";

const capabilityIcons = [GitBranch, Shield, Cloud, Layers3, LockKeyhole, Cpu];

export function CapabilitiesSection() {
  return (
    <section id="capabilities" className="relative py-20 lg:py-28 px-6 sm:px-12 lg:px-20 bg-panel border-b border-edge/25">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center space-x-4 mb-5">
          <span className="text-[11px] font-medium tracking-[0.35em] uppercase text-gold">
            02 / TECHNICAL ARSENAL
          </span>
          <div className="w-20 h-[1px] bg-gradient-to-r from-gold/80 via-edge/40 to-transparent" />
        </div>
        <h2 className="font-display text-4xl sm:text-6xl uppercase tracking-tight text-transparent bg-clip-text bg-gradient-to-b from-[#FFFFFF] via-champagne to-bronze mb-12">
          Built for the full lifecycle.
        </h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {portfolioData.capabilities.map((cap, index) => {
            const Icon = capabilityIcons[index];
            return (
              <div key={cap.id} className="gold-card gold-card-hover p-6 flex flex-col justify-between relative">
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <span className="w-11 h-11 border border-emerald/45 bg-emerald/10 flex items-center justify-center text-emerald-bright">
                      <Icon className="w-5 h-5" strokeWidth={1.5} />
                    </span>
                    <span className="font-mono-tech text-xs text-bronze">{cap.index} / 06</span>
                  </div>
                  <h3 className="text-lg font-semibold tracking-wide text-ivory mb-2">
                    {cap.title}
                  </h3>
                  <p className="text-sm font-light text-soft leading-relaxed mb-6">
                    {cap.description}
                  </p>
                </div>
                <div className="flex flex-wrap gap-1.5 pt-4 border-t border-edge/25">
                  {cap.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2.5 py-1 border border-emerald/35 bg-emerald/[0.08] font-mono-tech text-[11px] text-emerald-bright"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
