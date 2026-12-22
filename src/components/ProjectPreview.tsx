"use client";

import { motion } from "framer-motion";
import { ChevronDown, ChevronRight, Cloud, GitBranch, ShieldCheck } from "lucide-react";
import type { ProjectFlowStep, ProjectItem } from "@/data/portfolio";

const previewIcons = {
  pipeline: ShieldCheck,
  vault: ShieldCheck,
  observability: Cloud,
  aiops: GitBranch,
};

const kindLabel: Record<ProjectFlowStep["kind"], string> = {
  input: "INPUT",
  process: "PROCESS",
  control: "SECURITY CONTROL",
  output: "OUTPUT",
};

export function getProjectBadgeTone(badge: string) {
  const upper = badge.toUpperCase();
  if (upper.includes("DELIVERED")) {
    return {
      pill: "border-emerald/50 bg-emerald/15 text-emerald-bright",
      text: "text-emerald-bright",
    };
  }
  if (upper.includes("CUSTOM-BUILT")) {
    return {
      pill: "border-gold/50 bg-gold/15 text-champagne",
      text: "text-gold",
    };
  }
  return {
    pill: "border-edge bg-raised text-soft",
    text: "text-soft",
  };
}

function FlowDiagram({ steps }: { steps: ProjectFlowStep[] }) {
  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-2 mb-3 font-mono-tech text-[11px] uppercase tracking-[0.16em]">
        <span className="text-bronze">SIMPLIFIED FLOW · NOT A PRODUCTION DIAGRAM</span>
        {steps.some((s) => s.kind === "control") && (
          <span className="inline-flex items-center gap-1.5 text-emerald-bright">
            <ShieldCheck className="w-3 h-3" /> Security control
          </span>
        )}
      </div>
      <ol className="grid grid-cols-1 sm:grid-cols-3 gap-x-2.5 gap-y-3.5">
        {steps.map((step, i) => {
          const isControl = step.kind === "control";
          const isLast = i === steps.length - 1;
          const endsRow = (i + 1) % 3 === 0;
          return (
            <motion.li
              key={step.label}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.5, delay: i * 0.09, ease: [0.16, 1, 0.3, 1] }}
              className={`relative p-3 border ${
                isControl
                  ? "border-emerald/60 bg-emerald/[0.09] shadow-[0_0_20px_rgba(16,185,129,0.14)]"
                  : "border-edge/50 bg-card/90"
              }`}
            >
              <div className="flex items-center justify-between gap-2 mb-1.5">
                <span
                  className={`w-5 h-5 flex items-center justify-center border font-mono-tech text-[11px] ${
                    isControl ? "border-emerald/75 text-emerald-bright" : "border-edge text-muted"
                  }`}
                >
                  {i + 1}
                </span>
                {isControl ? (
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-bright" />
                ) : (
                  <span className="font-mono-tech text-[11px] tracking-[0.08em] text-muted">{kindLabel[step.kind]}</span>
                )}
              </div>
              <div className="text-[13px] font-semibold text-ivory leading-snug">{step.label}</div>
              <div className="mt-0.5 text-[11px] font-light leading-snug text-soft">{step.detail}</div>

              {!isLast && (
                <>
                  <span
                    aria-hidden="true"
                    className="sm:hidden absolute left-1/2 -bottom-[15px] -translate-x-1/2 z-10 flex w-5 h-5 items-center justify-center border border-gold/60 bg-surface text-gold"
                  >
                    <ChevronDown className="w-3 h-3" />
                  </span>
                  {!endsRow && (
                    <span
                      aria-hidden="true"
                      className="hidden sm:flex absolute -right-[15px] top-1/2 -translate-y-1/2 z-10 w-5 h-5 items-center justify-center border border-gold/60 bg-surface text-gold"
                    >
                      <ChevronRight className="w-3 h-3" />
                    </span>
                  )}
                </>
              )}
            </motion.li>
          );
        })}
      </ol>
    </div>
  );
}

export function ProjectPreview({ project, total }: { project: ProjectItem; total: number }) {
  const Icon = previewIcons[project.previewType];

  return (
    <div className="relative border border-edge/40 bg-surface overflow-hidden p-5 sm:p-6 min-h-[290px] flex flex-col justify-between">
      {/* Corner Gold Brackets */}
      <div className="pointer-events-none">
        <div className="absolute top-0 left-0 w-4 h-4 border-t border-l border-gold" />
        <div className="absolute top-0 right-0 w-4 h-4 border-t border-r border-gold" />
        <div className="absolute bottom-0 left-0 w-4 h-4 border-b border-l border-gold" />
        <div className="absolute bottom-0 right-0 w-4 h-4 border-b border-r border-gold" />
      </div>

      {/* Subtle gold radial + rotating radar */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_75%_20%,rgba(212,175,55,0.12),transparent_50%)] pointer-events-none" />
      <svg
        className="absolute -right-12 -top-12 w-56 h-56 opacity-20 pointer-events-none animate-slow-spin"
        viewBox="0 0 200 200"
        fill="none"
        aria-hidden="true"
      >
        <circle cx="100" cy="100" r="88" stroke="#D4AF37" strokeWidth="0.8" strokeDasharray="6 6" />
        <circle cx="100" cy="100" r="58" stroke="#334155" strokeWidth="0.8" />
        <line x1="100" y1="6" x2="100" y2="194" stroke="#D4AF37" strokeWidth="0.5" />
        <line x1="6" y1="100" x2="194" y2="100" stroke="#D4AF37" strokeWidth="0.5" />
      </svg>

      {/* Header */}
      <div className="relative flex items-center justify-between gap-3 border-b border-edge/25 pb-3.5">
        <span
          className={`px-2.5 py-1 border font-mono-tech text-[11px] uppercase tracking-[0.18em] ${getProjectBadgeTone(project.badge).pill}`}
        >
          {project.badge}
        </span>
        <span className="font-mono-tech text-[11px] text-muted">
          {project.number.replace(".", "")} / {String(total).padStart(2, "0")}
        </span>
      </div>

      {/* Content */}
      <div className="relative my-5 space-y-4">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 border border-gold/45 bg-card flex items-center justify-center shrink-0 text-gold shadow-[0_0_18px_rgba(212,175,55,0.15)]">
            <Icon className="w-6 h-6" strokeWidth={1.5} />
          </div>
          <div>
            <div className="font-mono-tech text-[11px] uppercase tracking-[0.2em] text-bronze">
              ARCHITECTURE FOCUS
            </div>
            <div className="text-base sm:text-lg font-semibold text-ivory">
              {project.subtitle}
            </div>
          </div>
        </div>

        {project.flow && <FlowDiagram key={project.id} steps={project.flow} />}

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          {project.highlights.map((highlight) => (
            <div
              key={highlight}
              className="flex items-center gap-2.5 px-3 py-2.5 border border-edge/25 bg-card/90 text-xs text-ivory"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-gold shadow-[0_0_8px_#D4AF37] shrink-0" />
              <span>{highlight}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom Stack */}
      <div className="relative flex flex-wrap gap-1.5 pt-3.5 border-t border-edge/40">
        {project.stack.map((tech) => (
          <span
            key={tech}
            className="px-2.5 py-1 border border-emerald/35 bg-emerald/[0.08] font-mono-tech text-[11px] text-emerald-bright"
          >
            {tech}
          </span>
        ))}
      </div>
    </div>
  );
}
