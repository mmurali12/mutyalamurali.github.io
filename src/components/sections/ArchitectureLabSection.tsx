"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Activity, ArrowUpRight, Cloud, Code2, Cpu, GitBranch, HelpCircle, Mail, ShieldCheck } from "lucide-react";
import { portfolioData } from "@/data/portfolio";

const stageIcons = [Code2, Mail, GitBranch, Cpu, Cloud, Activity];

export function ArchitectureLabSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const stages = portfolioData.labStages;
  const active = stages[activeIndex];

  return (
    <section
      id="engine"
      className="relative py-20 lg:py-28 px-6 sm:px-12 lg:px-20 bg-panel border-b border-edge/25"
    >
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center space-x-4 mb-5">
          <span className="text-[11px] font-medium tracking-[0.35em] uppercase text-gold">
            04 / ARCHITECTURE LAB
          </span>
          <div className="w-20 h-[1px] bg-gradient-to-r from-gold/80 via-edge/40 to-transparent" />
        </div>
        <h2 className="font-display text-4xl sm:text-6xl uppercase tracking-tight text-transparent bg-clip-text bg-gradient-to-b from-[#FFFFFF] via-champagne to-bronze mb-3">
          Security across the lifecycle.
        </h2>
        <p className="max-w-2xl text-sm font-light text-muted leading-relaxed mb-12">
          Where my work sits, from the first keystroke to the management report. Select a stage to see the controls, the trust boundary and the design question behind it.
        </p>

        {/* Lifecycle rail */}
        <div className="relative">
          <div
            aria-hidden="true"
            className="lab-rail hidden lg:block absolute top-[26px] left-[8.33%] right-[8.33%] h-px"
          />
          <ol className="relative grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-x-3 gap-y-6">
            {stages.map((stage, i) => {
              const Icon = stageIcons[i] ?? ShieldCheck;
              const isActive = i === activeIndex;
              return (
                <li key={stage.id}>
                  <button
                    type="button"
                    onClick={() => setActiveIndex(i)}
                    aria-pressed={isActive}
                    aria-label={`Stage ${i + 1}: ${stage.stage}`}
                    className="group w-full flex flex-col items-center text-center cursor-pointer"
                  >
                    <span
                      className={`relative z-10 flex w-[52px] h-[52px] items-center justify-center border transition-all duration-300 ${
                        isActive
                          ? "border-emerald bg-emerald text-canvas shadow-[0_0_28px_rgba(16,185,129,0.45)]"
                          : "border-gold/35 bg-surface text-emerald-bright group-hover:border-emerald"
                      }`}
                    >
                      <Icon className="w-5 h-5" strokeWidth={1.6} />
                    </span>
                    <span className="mt-3 font-mono-tech text-[11px] tracking-[0.2em] text-bronze">
                      0{i + 1}
                    </span>
                    <span
                      className={`mt-0.5 text-[12px] font-semibold uppercase tracking-[0.14em] transition-colors ${
                        isActive ? "text-champagne" : "text-cream group-hover:text-champagne"
                      }`}
                    >
                      {stage.stage}
                    </span>
                    <span className="mt-1 text-[11px] font-light leading-snug text-muted">
                      {stage.work}
                    </span>
                    <span
                      className={`mt-2 h-[2px] transition-all duration-300 ${
                        isActive ? "w-10 bg-gold" : "w-0 bg-transparent"
                      }`}
                    />
                  </button>
                </li>
              );
            })}
          </ol>
        </div>

        {/* Stage detail */}
        <motion.div
          key={active.id}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="gold-card mt-8 p-6 sm:p-8 grid lg:grid-cols-12 gap-8"
        >
          <div className="lg:col-span-7 space-y-5">
            <div>
              <div className="flex flex-wrap items-center gap-3 mb-2">
                <span className="font-mono-tech text-xs text-gold">
                  0{activeIndex + 1} / {active.stage}
                </span>
                <span className="px-2.5 py-0.5 border border-gold/45 bg-gold/10 font-mono-tech text-[11px] uppercase tracking-[0.16em] text-champagne">
                  My work: {active.work}
                </span>
              </div>
              <h3 className="text-2xl sm:text-3xl font-semibold text-ivory mb-3">
                {active.title}
              </h3>
              <p className="text-sm sm:text-base font-light text-soft leading-relaxed">
                {active.summary}
              </p>
            </div>

            <ul className="space-y-2">
              {active.controls.map((control) => (
                <li
                  key={control}
                  className="flex items-start gap-3 border border-emerald/35 bg-emerald/[0.07] px-3.5 py-2.5 text-sm text-cream"
                >
                  <ShieldCheck className="w-4 h-4 mt-0.5 shrink-0 text-emerald-bright" />
                  <span>{control}</span>
                </li>
              ))}
            </ul>

            <div className="flex flex-wrap gap-1.5 pt-1">
              {active.tools.map((tool) => (
                <span
                  key={tool}
                  className="px-2.5 py-1 border border-emerald/35 bg-emerald/[0.08] font-mono-tech text-[11px] text-emerald-bright"
                >
                  {tool}
                </span>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 flex flex-col gap-4">
            <div className="border border-emerald/35 bg-surface p-5">
              <div className="flex items-center gap-2 font-mono-tech text-[11px] uppercase tracking-[0.2em] text-emerald-bright mb-2">
                <ShieldCheck className="w-4 h-4" />
                Trust boundary
              </div>
              <p className="text-sm font-light leading-relaxed text-soft">{active.boundary}</p>
            </div>
            <div className="border border-edge/35 bg-surface p-5">
              <div className="flex items-center gap-2 font-mono-tech text-[11px] uppercase tracking-[0.2em] text-gold mb-2">
                <HelpCircle className="w-4 h-4" />
                Design question
              </div>
              <p className="text-sm font-light leading-relaxed text-soft">{active.question}</p>
            </div>
            <a
              href={active.link.href}
              className="inline-flex w-fit items-center gap-2 px-4 py-2.5 border border-edge/55 hover:border-gold text-[11px] tracking-[0.2em] uppercase text-cream transition-colors"
            >
              {active.link.label}
              <ArrowUpRight className="w-3.5 h-3.5 text-gold" />
            </a>
          </div>
        </motion.div>

        {/* AI guardrails */}
        <div className="mt-14">
          <div className="font-mono-tech text-[11px] uppercase tracking-[0.3em] text-gold mb-2">
            PRINCIPLES FOR RAG AND AGENTIC AI
          </div>
          <h3 className="text-xl sm:text-2xl font-semibold text-ivory mb-5">
            Guardrails I design into AI systems
          </h3>
          <ul className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {portfolioData.aiGuardrails.map((item) => (
              <li
                key={item}
                className="gold-card flex items-start gap-3 px-4 py-3.5 text-sm font-light text-cream"
              >
                <ShieldCheck className="w-4 h-4 mt-0.5 shrink-0 text-gold" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <p className="mt-4 text-[11px] font-light text-muted">
            These are design principles from my RAG and agentic AI work, not a claim that every system has every control.
          </p>
        </div>
      </div>
    </section>
  );
}
