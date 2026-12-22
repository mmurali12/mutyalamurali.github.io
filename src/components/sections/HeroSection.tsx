"use client";

import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { HeroAmbience } from "@/components/HeroAmbience";
import { portfolioData } from "@/data/portfolio";
import { assetPath } from "@/lib/paths";

export function HeroSection() {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const syncPlayback = () => {
      if (mq.matches) {
        video.pause();
      } else {
        video.play().catch(() => {});
      }
    };
    syncPlayback();
    mq.addEventListener("change", syncPlayback);
    return () => mq.removeEventListener("change", syncPlayback);
  }, []);

  return (
    <section className="relative min-h-screen flex flex-col justify-between overflow-hidden bg-canvas">
      {/* Subtle full-width architectural security grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 opacity-[0.22] bg-[linear-gradient(to_right,rgba(148,163,184,0.08)_1px,transparent_1px),linear-gradient(to_bottom,rgba(148,163,184,0.08)_1px,transparent_1px)] bg-[size:64px_64px] [mask-image:radial-gradient(ellipse_80%_75%_at_50%_45%,black_30%,transparent_100%)]"
      />

      {/* Centered full-body video stage with soft elliptical spotlight mask */}
      <div className="relative h-[70vh] min-h-[420px] w-full shrink-0 overflow-hidden pointer-events-none flex items-end justify-center lg:absolute lg:inset-0 lg:z-0 lg:h-auto lg:min-h-0">
        {/* Ambient studio aura behind subject */}
        <div
          aria-hidden="true"
          className="hidden lg:block absolute inset-0 bg-[radial-gradient(ellipse_38%_58%_at_50%_48%,rgba(16,185,129,0.14)_0%,rgba(212,175,55,0.08)_40%,transparent_72%)]"
        />

        {/* Grounded studio floor glow */}
        <div
          aria-hidden="true"
          className="hidden lg:block absolute inset-x-0 bottom-0 h-[26%] bg-[radial-gradient(ellipse_48%_60%_at_50%_100%,rgba(16,185,129,0.18)_0%,rgba(212,175,55,0.09)_45%,transparent_75%)]"
        />

        {/* Elliptical spotlight-masked video so wall edges dissolve into Obsidian Slate */}
        <div className="relative h-full w-full flex items-end justify-center lg:w-auto lg:h-[94vh] lg:mt-auto lg:[mask-image:radial-gradient(ellipse_60%_76%_at_50%_48%,black_34%,rgba(0,0,0,0.68)_58%,transparent_90%)]">
          <video
            ref={videoRef}
            src={assetPath("/videos/hero.mp4")}
            poster={assetPath("/images/murali-hero.webp")}
            autoPlay
            loop
            muted
            playsInline
            preload="auto"
            aria-label="Mutyala Murali"
            className="h-full w-full object-cover object-[50%_10%] lg:w-auto lg:max-w-none lg:object-contain lg:[clip-path:inset(0_0_5.2%_0)] brightness-[1.02] contrast-[1.08] saturate-[0.95]"
          />
          {/* Subtle Obsidian Slate atmospheric tint to harmonize video with #0B1120 */}
          <div
            aria-hidden="true"
            className="hidden lg:block absolute inset-0 bg-canvas/20 mix-blend-color pointer-events-none"
          />
        </div>

        {/* Left & right Obsidian Slate fades for crisp typography */}
        <div className="hidden lg:block absolute inset-y-0 left-0 w-[40%] bg-gradient-to-r from-canvas via-canvas/85 to-transparent" />
        <div className="hidden lg:block absolute inset-y-0 right-0 w-[36%] bg-gradient-to-l from-canvas via-canvas/85 to-transparent" />
        {/* Top navbar scrim & bottom horizon fade */}
        <div className="absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-canvas/95 via-canvas/45 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-32 lg:h-28 bg-gradient-to-t from-canvas via-canvas/70 to-transparent" />
        <HeroAmbience />
      </div>

      {/* Main 3-column cinematic foreground */}
      <div className="relative z-10 flex-1 flex items-center w-full px-6 sm:px-12 lg:px-16 pb-10 -mt-20 lg:mt-0 lg:pt-24 lg:pb-8">
        <div className="max-w-[1400px] mx-auto w-full flex flex-col lg:flex-row items-start lg:items-center justify-between gap-10">
          {/* Left column: tightly grouped identity + headline + CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-sm xl:max-w-[27rem]"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 mb-5 border border-emerald/35 bg-emerald/10 font-mono-tech text-[11px] tracking-[0.2em] uppercase text-emerald-bright">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-bright shadow-[0_0_8px_#10B981]" aria-hidden="true" />
              SENIOR DEVSECOPS · APPSEC · AI SECURITY
            </div>

            <h1 className="font-display text-6xl sm:text-7xl lg:text-[5.2rem] xl:text-[6rem] tracking-tight uppercase leading-[0.86] mb-5 select-none">
              <span className="block text-transparent bg-clip-text bg-gradient-to-b from-[#FFFFFF] via-[#E2E8F0] to-[#94A3B8] drop-shadow-[0_4px_12px_rgba(0,0,0,0.85)]">
                I SECURE
              </span>
              <span className="block text-transparent bg-clip-text bg-gradient-to-b from-[#F7E7C4] via-[#D4AF37] to-[#86632F] drop-shadow-[0_8px_25px_rgba(212,175,55,0.3)]">
                CLOUD &amp;
              </span>
              <span className="block text-transparent bg-clip-text bg-gradient-to-b from-[#DFBE8A] via-[#B89B5E] to-[#7A5A2E] drop-shadow-[0_10px_30px_rgba(184,155,94,0.35)]">
                DELIVERY
              </span>
            </h1>

            <p className="text-xs sm:text-sm font-light text-soft leading-[1.8] tracking-wide mb-7">
              ~5 years embedding security into CI/CD, Kubernetes, and cloud
              delivery — and building RAG, MCP, and agentic AI workflows for
              reliable security operations.
            </p>

            <div className="flex flex-wrap items-center gap-3.5">
              <a
                href="#projects"
                className="relative group inline-flex items-center space-x-2.5 px-5 py-3.5 border border-emerald bg-emerald hover:bg-emerald-bright text-canvas text-[11px] font-semibold tracking-[0.22em] uppercase transition-all duration-300 shadow-[0_0_24px_rgba(16,185,129,0.3)] hover:shadow-[0_0_32px_rgba(16,185,129,0.55)]"
              >
                <span>EXPLORE MY WORK</span>
                <span className="text-xs text-canvas transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                  ↗
                </span>
              </a>

              <a
                href={portfolioData.contact.resume}
                download="Mutyala-Murali-Resume.pdf"
                className="inline-flex items-center space-x-2 px-5 py-3.5 border border-gold/55 bg-card/75 hover:border-emerald hover:shadow-[0_0_20px_rgba(16,185,129,0.25)] text-ivory hover:text-emerald-bright text-[11px] font-medium tracking-[0.22em] uppercase transition-all duration-300"
              >
                <span>RESUME PDF</span>
                <span className="text-xs text-gold">↓</span>
              </a>
            </div>
          </motion.div>

          {/* Right column: anchored quote & signature card */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4, duration: 1, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col items-start lg:items-end lg:text-right select-none [text-shadow:0_2px_10px_rgba(0,0,0,0.95)] lg:max-w-[18.5rem] lg:border-r-2 lg:border-gold/50 lg:pr-5"
          >
            <div className="space-y-1.5 text-xs sm:text-sm tracking-[0.2em] uppercase font-light text-cream">
              <div>
                <span className="text-gold font-serif text-lg mr-1">“</span>
                SECURITY IS MY CRAFT.
              </div>
              <div>
                RELIABILITY IS MY GOAL.
                <span className="text-gold font-serif text-lg ml-1">”</span>
              </div>
            </div>
            <div className="w-36 h-[1px] bg-gradient-to-r from-transparent via-gold/75 to-emerald/60 my-4" />
            <div className="font-script text-3xl sm:text-4xl whitespace-nowrap text-champagne drop-shadow-[0_0_12px_rgba(243,219,179,0.4)]">
              Mutyala Murali
            </div>
            <p className="font-mono-tech text-[11px] tracking-[0.24em] uppercase text-muted mt-2">
              DEVSECOPS &amp; APPSEC ENGINEER
            </p>
          </motion.div>
        </div>
      </div>

      {/* Unified bottom horizon bar tying left, center, and right together */}
      <div className="relative z-10 w-full border-t border-gold/20 bg-canvas/70 backdrop-blur-md">
        <div className="max-w-[1400px] mx-auto px-6 sm:px-12 lg:px-16 py-3.5 flex flex-wrap items-center justify-between gap-4 font-mono-tech text-[11px] uppercase tracking-[0.2em] text-muted">
          <span className="text-cream">
            BENGALURU, IN <span className="text-gold mx-2">·</span> VIBE CODER
          </span>
          <a
            href="#impact"
            className="hidden sm:inline-flex items-center gap-2 text-emerald-bright hover:text-ivory transition-colors"
          >
            <span>SCROLL TO EXPLORE</span>
            <span aria-hidden="true">↓</span>
          </a>
          <span className="inline-flex items-center gap-2 text-cream">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-bright shadow-[0_0_8px_#10B981]" aria-hidden="true" />
            OPEN TO SENIOR ROLES
          </span>
        </div>
      </div>
    </section>
  );
}
