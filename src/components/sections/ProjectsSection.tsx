"use client";

import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import { ProjectPreview, getProjectBadgeTone } from "@/components/ProjectPreview";

export function ProjectsSection() {
  const [selectedProjectIndex, setSelectedProjectIndex] = useState(0);
  const activeProject = portfolioData.projects[selectedProjectIndex];
  const activeBadgeTone = getProjectBadgeTone(activeProject.badge);

  return (
    <section id="projects" className="relative py-20 lg:py-28 px-6 sm:px-12 lg:px-20 bg-canvas border-b border-edge/25">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <div className="flex items-center space-x-4 mb-5">
              <span className="text-[11px] font-medium tracking-[0.35em] uppercase text-gold">
                03 / SELECTED WORK
              </span>
              <div className="w-20 h-[1px] bg-gradient-to-r from-gold/80 via-edge/40 to-transparent" />
            </div>
            <h2 className="font-display text-4xl sm:text-6xl uppercase tracking-tight text-transparent bg-clip-text bg-gradient-to-b from-[#FFFFFF] via-champagne to-bronze">
              Projects &amp; PoCs.
            </h2>
          </div>
          <p className="max-w-md text-xs sm:text-sm font-light text-muted leading-relaxed">
            Status labels clearly distinguish delivered systems, proofs of concept, and architecture concepts. Outcomes are shared only when validated.
          </p>
        </div>

        <div className="gold-card p-5 sm:p-6 mb-8 border-l-2 border-l-gold flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="font-mono-tech text-[11px] uppercase tracking-[0.24em] text-gold mb-1">
              PRACTICAL HANDS-ON WORK
            </div>
            <h3 className="text-lg font-semibold text-ivory">
              GitLab security &amp; deployment engineering
            </h3>
            <p className="text-sm font-light text-soft mt-1 max-w-3xl">
              Hands-on investigation of pipeline execution policies, cross-project includes, vulnerability detection changes, build failures, and Kubernetes deployment templates (sanitized for privacy).
            </p>
          </div>
          <a
            href="#engine"
            className="shrink-0 inline-flex items-center gap-2 px-4 py-2 border border-edge/55 hover:border-gold text-[11px] tracking-[0.2em] uppercase text-cream"
          >
            View Lab <ArrowUpRight className="w-3.5 h-3.5 text-gold" />
          </a>
        </div>

        <div className="grid lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-5 space-y-2.5">
            {portfolioData.projects.map((project, idx) => {
              const isSelected = idx === selectedProjectIndex;
              const tone = getProjectBadgeTone(project.badge);
              return (
                <button
                  key={project.id}
                  onClick={() => setSelectedProjectIndex(idx)}
                  aria-pressed={isSelected}
                  className={`w-full text-left p-4 border transition-all cursor-pointer ${
                    isSelected
                      ? "bg-raised border-gold shadow-[0_12px_35px_rgba(212,175,55,0.12)]"
                      : "bg-surface border-edge/30 hover:border-gold/55"
                  }`}
                >
                  <div className="flex items-center justify-between font-mono-tech text-[11px] mb-1">
                    <span className={tone.text}>
                      {project.number} {project.badge.toUpperCase()}
                    </span>
                    <ArrowUpRight className={`w-3.5 h-3.5 ${isSelected ? "text-gold" : "text-muted"}`} />
                  </div>
                  <div className="text-base font-semibold text-ivory">{project.title}</div>
                  <div className="text-xs font-light text-muted mt-0.5 line-clamp-1">
                    {project.tagline}
                  </div>
                </button>
              );
            })}
          </div>

          <div className="lg:col-span-7 gold-card p-6 sm:p-7 space-y-6">
            <div>
              <div className="flex flex-wrap items-center gap-2.5 mb-3">
                <span className="font-mono-tech text-xs text-gold">{activeProject.number}</span>
                <span
                  className={`px-3 py-0.5 border font-mono-tech text-[11px] uppercase tracking-[0.2em] ${activeBadgeTone.pill}`}
                >
                  {activeProject.badge}
                </span>
              </div>
              <h3 className="text-2xl sm:text-3xl font-semibold text-ivory">
                {activeProject.title}
              </h3>
              <p className="font-serif italic text-gold text-sm sm:text-base mt-1">
                {activeProject.tagline}
              </p>
              <p className="text-sm sm:text-base font-light text-soft leading-relaxed mt-4">
                {activeProject.description}
              </p>
            </div>

            <ProjectPreview project={activeProject} total={portfolioData.projects.length} />
          </div>
        </div>
      </div>
    </section>
  );
}
