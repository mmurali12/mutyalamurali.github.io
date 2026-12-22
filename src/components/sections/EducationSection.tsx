"use client";

import { Award, GraduationCap, MapPin } from "lucide-react";
import { portfolioData } from "@/data/portfolio";

export function EducationSection() {
  return (
    <section id="education" className="relative py-20 lg:py-28 px-6 sm:px-12 lg:px-20 bg-panel border-b border-edge/25">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center space-x-4 mb-5">
          <span className="text-[11px] font-medium tracking-[0.35em] uppercase text-gold">
            06 / EDUCATION &amp; CERTIFICATIONS
          </span>
          <div className="w-20 h-[1px] bg-gradient-to-r from-gold/80 via-edge/40 to-transparent" />
        </div>
        <h2 className="font-display text-4xl sm:text-6xl uppercase tracking-tight text-transparent bg-clip-text bg-gradient-to-b from-[#FFFFFF] via-champagne to-bronze mb-12">
          Academic &amp; credentials.
        </h2>

        <div className="grid lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-5 space-y-5">
            {portfolioData.educationList.map((edu) => (
              <div key={edu.degree} className="gold-card gold-card-hover p-6 sm:p-7">
                <div className="flex items-center justify-between gap-3 mb-4">
                  <span className="w-11 h-11 border border-gold/45 bg-raised flex items-center justify-center text-gold">
                    <GraduationCap className="w-5 h-5" strokeWidth={1.5} />
                  </span>
                  <span className="px-3 py-1 border border-gold/40 bg-gold/10 font-mono-tech text-[11px] text-champagne">
                    {edu.year}
                  </span>
                </div>
                <div className="font-mono-tech text-[11px] uppercase tracking-[0.22em] text-gold mb-1.5">
                  ACADEMIC DEGREE
                </div>
                <h3 className="text-lg sm:text-xl font-semibold text-ivory mb-2">
                  {edu.degree}
                </h3>
                <p className="text-sm font-light text-soft mb-5">
                  {edu.institution}
                </p>
                <div className="flex flex-wrap gap-1.5 pt-4 border-t border-edge/25">
                  {edu.highlights.map((h) => (
                    <span
                      key={h}
                      className="px-2.5 py-0.5 border border-emerald/35 bg-emerald/[0.08] font-mono-tech text-[11px] text-emerald-bright"
                    >
                      {h}
                    </span>
                  ))}
                </div>
              </div>
            ))}

            <div className="gold-card p-5 flex items-center gap-4">
              <span className="w-10 h-10 border border-edge/45 bg-raised flex items-center justify-center text-gold shrink-0">
                <MapPin className="w-4 h-4" />
              </span>
              <div>
                <div className="font-mono-tech text-[11px] uppercase tracking-[0.22em] text-bronze">
                  BASE LOCATION
                </div>
                <div className="text-sm text-cream mt-0.5">
                  {portfolioData.contact.location}
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 grid sm:grid-cols-1 gap-4">
            {portfolioData.certificationsList.map((cert, idx) => (
              <div key={cert.title} className="gold-card gold-card-hover p-6 flex items-start gap-4">
                <span className="w-11 h-11 border border-gold/45 bg-raised flex items-center justify-center text-gold shrink-0">
                  <Award className="w-5 h-5" strokeWidth={1.5} />
                </span>
                <div className="flex-1">
                  <div className="flex items-center justify-between gap-2 mb-1">
                    <span className="font-mono-tech text-[11px] uppercase tracking-[0.2em] text-gold">
                      {cert.issuer}
                    </span>
                    <span className="font-mono-tech text-[11px] text-bronze">
                      0{idx + 1} / 0{portfolioData.certificationsList.length}
                    </span>
                  </div>
                  <h3 className="text-base sm:text-lg font-semibold text-ivory mb-1">
                    {cert.title}
                  </h3>
                  <p className="text-xs sm:text-sm font-light text-soft leading-relaxed">
                    {cert.focus}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
