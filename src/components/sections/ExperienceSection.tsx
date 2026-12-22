"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ChevronDown, MapPin } from "lucide-react";
import { portfolioData } from "@/data/portfolio";

export function ExperienceSection() {
  const [openId, setOpenId] = useState<string | null>(null);
  const currentRoles = portfolioData.journey.filter((role) => role.current);
  const earlierRoles = portfolioData.journey.filter((role) => !role.current);

  return (
    <section
      id="journey"
      className="relative py-20 lg:py-28 px-6 sm:px-12 lg:px-20 bg-canvas border-b border-edge/25"
    >
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center space-x-4 mb-5">
          <span className="text-[11px] font-medium tracking-[0.35em] uppercase text-gold">
            05 / WORK EXPERIENCE
          </span>
          <div className="w-20 h-[1px] bg-gradient-to-r from-gold/80 via-edge/40 to-transparent" />
        </div>
        <h2 className="font-display text-4xl sm:text-6xl uppercase tracking-tight text-transparent bg-clip-text bg-gradient-to-b from-[#FFFFFF] via-champagne to-bronze mb-12">
          Professional journey.
        </h2>

        {/* Current role */}
        {currentRoles.map((role) => (
          <motion.article
            key={role.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="relative border border-gold/50 bg-gradient-to-br from-raised to-surface p-6 sm:p-9 shadow-[0_0_60px_rgba(212,175,55,0.08)]"
          >
            <div className="pointer-events-none" aria-hidden="true">
              <div className="absolute top-0 left-0 w-6 h-6 border-t-2 border-l-2 border-gold" />
              <div className="absolute top-0 right-0 w-6 h-6 border-t-2 border-r-2 border-gold" />
              <div className="absolute bottom-0 left-0 w-6 h-6 border-b-2 border-l-2 border-gold" />
              <div className="absolute bottom-0 right-0 w-6 h-6 border-b-2 border-r-2 border-gold" />
            </div>

            <div className="flex flex-wrap items-center gap-3 mb-4">
              <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 border border-gold/50 bg-gold/10 font-mono-tech text-[11px] tracking-[0.2em] text-champagne">
                <span className="w-1.5 h-1.5 rounded-full bg-success" aria-hidden="true" />
                CURRENT ROLE
              </span>
              <span className="font-mono-tech text-[12px] text-cream">{role.period}</span>
              <span className="inline-flex items-center gap-1.5 font-mono-tech text-[11px] text-bronze">
                <MapPin className="w-3 h-3" /> {role.location}
              </span>
            </div>

            <h3 className="text-3xl sm:text-4xl font-semibold text-ivory leading-tight">
              {role.role}
            </h3>
            <p className="mt-1.5 text-base sm:text-lg text-gold">{role.company}</p>

            <div className="mt-8 grid lg:grid-cols-12 gap-10">
              <div className="lg:col-span-7">
                <div className="font-mono-tech text-[11px] uppercase tracking-[0.24em] text-bronze mb-4">
                  WHAT I DO
                </div>
                <ul className="space-y-3.5">
                  {role.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-3 text-sm font-light leading-relaxed text-cream">
                      <span className="mt-[9px] w-1.5 h-1.5 shrink-0 rotate-45 bg-gold" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="lg:col-span-5 space-y-6">
                <div>
                  <div className="font-mono-tech text-[11px] uppercase tracking-[0.24em] text-bronze mb-4">
                    KEY RESULTS
                  </div>
                  <dl className="grid grid-cols-2 gap-px bg-gold/25 border border-gold/25">
                    {role.results.map((result) => (
                      <div key={result.label} className="bg-surface p-4">
                        <dt className="sr-only">{result.label}</dt>
                        <dd>
                          <span className="block font-display text-3xl sm:text-4xl leading-none text-transparent bg-clip-text bg-gradient-to-b from-[#F7E7C4] via-[#C99E5D] to-bronze">
                            {result.value}
                          </span>
                          <span className="mt-2 block text-[11.5px] font-light leading-snug text-soft">
                            {result.label}
                          </span>
                        </dd>
                      </div>
                    ))}
                  </dl>
                </div>

                <div>
                  <div className="font-mono-tech text-[11px] uppercase tracking-[0.24em] text-bronze mb-3">
                    TOOLS &amp; SKILLS
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {role.skills.map((skill) => (
                      <span
                        key={skill}
                        className="px-2.5 py-1 border border-emerald/35 bg-emerald/[0.08] font-mono-tech text-[11px] text-emerald-bright"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </motion.article>
        ))}

        {/* Earlier roles */}
        <div className="mt-14">
          <div className="flex items-center gap-4 mb-6">
            <h3 className="font-mono-tech text-[11px] uppercase tracking-[0.3em] text-cream">
              Earlier roles
            </h3>
            <div className="h-px flex-1 bg-gradient-to-r from-edge/40 to-transparent" />
          </div>

          <div className="relative pl-6 sm:pl-8 border-l border-gold/40 space-y-4">
            {earlierRoles.map((role) => {
              const isOpen = openId === role.id;
              const panelId = `role-details-${role.id}`;
              return (
                <article key={role.id} className="gold-card gold-card-hover relative p-5 sm:p-6">
                  <span
                    className="hidden sm:block absolute -left-[39px] top-7 w-3 h-3 rounded-full bg-gold shadow-[0_0_10px_#D4AF37]"
                    aria-hidden="true"
                  />

                  <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 mb-3">
                    <span className="px-3 py-1 border border-gold/40 bg-gold/10 font-mono-tech text-[11px] text-champagne">
                      {role.period}
                    </span>
                    <span className="inline-flex items-center gap-1.5 font-mono-tech text-[11px] text-bronze">
                      <MapPin className="w-3 h-3" /> {role.location}
                    </span>
                  </div>

                  <h3 className="text-xl sm:text-2xl font-semibold text-ivory">{role.role}</h3>
                  <p className="mt-0.5 text-sm sm:text-base text-gold">{role.company}</p>

                  <ul className="mt-4 flex flex-wrap gap-2" aria-label="Key results">
                    {role.results.map((result) => (
                      <li
                        key={result.label}
                        className="inline-flex items-baseline gap-1.5 px-3 py-1.5 border border-gold/40 bg-gold/[0.07]"
                      >
                        <span className="font-mono-tech text-[13px] font-semibold text-champagne">{result.value}</span>
                        <span className="text-[11.5px] font-light text-soft">{result.label}</span>
                      </li>
                    ))}
                  </ul>

                  <button
                    type="button"
                    onClick={() => setOpenId(isOpen ? null : role.id)}
                    aria-expanded={isOpen}
                    aria-controls={isOpen ? panelId : undefined}
                    className="mt-5 inline-flex items-center gap-2 font-mono-tech text-[11px] uppercase tracking-[0.2em] text-cream hover:text-gold transition-colors cursor-pointer"
                  >
                    {isOpen ? "Hide responsibilities" : "Show responsibilities"}
                    <ChevronDown className={`w-3.5 h-3.5 text-gold transition-transform ${isOpen ? "rotate-180" : ""}`} />
                  </button>

                  {isOpen && (
                    <motion.div
                      id={panelId}
                      initial={{ opacity: 0, y: -6 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.3 }}
                      className="mt-4 pt-4 border-t border-edge/25"
                    >
                      <ul className="space-y-3">
                        {role.highlights.map((item) => (
                          <li key={item} className="flex items-start gap-3 text-sm font-light leading-relaxed text-cream">
                            <span className="mt-[9px] w-1.5 h-1.5 shrink-0 rotate-45 bg-gold" aria-hidden="true" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                      <div className="mt-5 flex flex-wrap gap-1.5">
                        {role.skills.map((skill) => (
                          <span
                            key={skill}
                            className="px-2.5 py-0.5 border border-emerald/35 bg-emerald/[0.08] font-mono-tech text-[11px] text-emerald-bright"
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
