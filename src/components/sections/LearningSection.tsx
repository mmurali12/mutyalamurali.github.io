"use client";

import { portfolioData } from "@/data/portfolio";

export function LearningSection() {
  return (
    <section id="learning" className="relative py-20 lg:py-28 px-6 sm:px-12 lg:px-20 bg-canvas border-b border-edge/25">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center space-x-4 mb-5">
          <span className="text-[11px] font-medium tracking-[0.35em] uppercase text-gold">
            07 / APPROACH &amp; EXPLORATION
          </span>
          <div className="w-20 h-[1px] bg-gradient-to-r from-gold/80 via-edge/40 to-transparent" />
        </div>
        <h2 className="font-display text-4xl sm:text-6xl uppercase tracking-tight text-transparent bg-clip-text bg-gradient-to-b from-[#FFFFFF] via-champagne to-bronze mb-12">
          Always learning.
        </h2>

        <div className="grid lg:grid-cols-2 gap-6 mb-10">
          <div className="gold-card p-6 sm:p-8">
            <h3 className="text-xl font-semibold text-ivory mb-5">
              How I approach engineering
            </h3>
            <ol className="space-y-4">
              {portfolioData.approach.map((item, index) => (
                <li key={item} className="flex items-start gap-3 text-sm font-light leading-relaxed text-cream">
                  <span className="font-mono-tech text-xs text-gold pt-0.5">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ol>
          </div>

          <div className="gold-card p-6 sm:p-8 space-y-5">
            <h3 className="text-xl font-semibold text-ivory">
              Current learning &amp; direction
            </h3>
            <p className="text-sm font-light leading-relaxed text-soft">
              {portfolioData.learning.description}
            </p>
            <div>
              <p className="font-mono-tech text-[11px] uppercase tracking-[0.22em] text-gold mb-3">
                Topics I&apos;m exploring
              </p>
              <div className="flex flex-wrap gap-2">
                {portfolioData.learning.topics.map((topic) => (
                  <span
                    key={topic}
                    className="px-3 py-1 border border-gold/35 bg-gold/10 font-mono-tech text-[11px] text-champagne"
                  >
                    {topic}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-4">
          {portfolioData.insights.map((insight) => (
            <article key={insight.title} className="gold-card gold-card-hover p-6">
              <div className="font-mono-tech text-[11px] uppercase tracking-[0.2em] text-gold mb-2">
                INSIGHT IN PROGRESS
              </div>
              <h4 className="text-base font-semibold text-ivory mb-2">{insight.title}</h4>
              <p className="text-sm font-light leading-relaxed text-soft">
                {insight.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
