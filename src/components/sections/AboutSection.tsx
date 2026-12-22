"use client";

import { useState, useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import Image from "next/image";
import { Award, Briefcase, Clock, FolderGit2 } from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import { assetPath } from "@/lib/paths";

export function AboutSection() {
  const portraitRef = useRef<HTMLDivElement>(null);
  const [portraitHovered, setPortraitHovered] = useState(false);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const spotX = useMotionValue(200);
  const spotY = useMotionValue(200);
  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [14, -14]), {
    damping: 18,
    stiffness: 220,
  });
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-14, 14]), {
    damping: 18,
    stiffness: 220,
  });
  const spotlightBg = useTransform(
    [spotX, spotY],
    ([x, y]) =>
      `radial-gradient(circle 240px at ${x}px ${y}px, rgba(255,255,255,0.32), rgba(212,175,55,0.18), transparent 80%)`
  );

  return (
    <>
      <section
        id="about"
        className="relative w-full min-h-screen bg-canvas text-ivory py-20 lg:py-28 px-6 sm:px-12 lg:px-20 overflow-hidden flex items-center border-t border-edge/25"
      >
        <div className="max-w-7xl mx-auto w-full relative z-10">
          <div className="flex items-center space-x-4 mb-10">
            <span className="text-[11px] font-medium tracking-[0.35em] uppercase text-gold">
              01 / ABOUT ME
            </span>
            <div className="w-20 h-[1px] bg-gradient-to-r from-gold/80 via-edge/40 to-transparent" />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            <div className="lg:col-span-7 flex flex-col justify-center">
              <h2 className="font-display text-5xl sm:text-6xl md:text-7xl lg:text-[4.8rem] tracking-tight uppercase leading-[0.88] mb-6 select-none">
                <span className="block text-transparent bg-clip-text bg-gradient-to-b from-[#FFFFFF] via-[#E2E8F0] to-[#94A3B8] drop-shadow-[0_4px_10px_rgba(0,0,0,0.85)]">
                  I DON&apos;T JUST SCAN CODE.
                </span>
                <span className="block text-transparent bg-clip-text bg-gradient-to-b from-[#F7E7C4] via-[#D4AF37] to-[#86632F] drop-shadow-[0_8px_25px_rgba(212,175,55,0.3)]">
                  I BUILD TRUST INTO DELIVERY.
                </span>
              </h2>

              <p className="text-xs sm:text-sm md:text-[14.5px] font-light text-soft leading-[1.85] tracking-wide mb-5 max-w-xl">
                I&apos;m <span className="text-champagne font-medium">Mutyala Murali</span>, a{" "}
                <span className="text-champagne font-medium">
                  Senior DevSecOps &amp; Application Security Engineer
                </span>{" "}
                and <span className="text-champagne font-medium">Vibe Coder</span> with
                approximately five years of experience integrating security into
                software delivery — from source code and dependencies to containers,
                Kubernetes, and cloud pipelines.
              </p>
              <p className="text-xs sm:text-sm text-muted leading-[1.85] tracking-wide mb-10 max-w-xl">
                {portfolioData.intro.bio2}
              </p>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 pt-6 pb-2 border-t border-edge/25">
                <div className="flex flex-col items-start">
                  <Clock className="w-7 h-7 text-gold mb-3 drop-shadow-[0_0_8px_rgba(212,175,55,0.35)]" strokeWidth={1.4} />
                  <span className="font-display text-3xl sm:text-4xl text-ivory tracking-tight">5+</span>
                  <span className="text-[11px] font-medium tracking-[0.2em] uppercase text-muted mt-1 leading-relaxed">
                    YEARS OF<br />EXPERIENCE
                  </span>
                </div>

                <div className="flex flex-col items-start">
                  <FolderGit2 className="w-7 h-7 text-gold mb-3 drop-shadow-[0_0_8px_rgba(212,175,55,0.35)]" strokeWidth={1.4} />
                  <span className="font-display text-3xl sm:text-4xl text-gold tracking-tight">{portfolioData.projects.length}</span>
                  <span className="text-[11px] font-medium tracking-[0.2em] uppercase text-muted mt-1 leading-relaxed">
                    INITIATIVES<br />&amp; POCS
                  </span>
                </div>

                <div className="flex flex-col items-start">
                  <Award className="w-7 h-7 text-gold mb-3 drop-shadow-[0_0_8px_rgba(212,175,55,0.35)]" strokeWidth={1.4} />
                  <span className="font-display text-3xl sm:text-4xl text-ivory tracking-tight">{portfolioData.certificationsList.length}</span>
                  <span className="text-[11px] font-medium tracking-[0.2em] uppercase text-muted mt-1 leading-relaxed">
                    CREDENTIALS<br />&amp; CERTIFICATES
                  </span>
                </div>

                <div className="flex flex-col items-start">
                  <Briefcase className="w-7 h-7 text-gold mb-3 drop-shadow-[0_0_8px_rgba(212,175,55,0.35)]" strokeWidth={1.4} />
                  <span className="font-display text-3xl sm:text-4xl text-gold tracking-tight">{portfolioData.journey.length}</span>
                  <span className="text-[11px] font-medium tracking-[0.2em] uppercase text-muted mt-1 leading-relaxed">
                    PROFESSIONAL<br />EMPLOYERS
                  </span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 flex items-center justify-center relative" style={{ perspective: "1400px" }}>
              <motion.div
                animate={{
                  scale: portraitHovered ? 1.15 : 1,
                  opacity: portraitHovered ? 0.35 : 0.16,
                  rotate: portraitHovered ? 180 : 0,
                }}
                transition={{ duration: 2.5, ease: "easeOut" }}
                className="absolute -inset-6 bg-[conic-gradient(from_0deg,#D4AF37_0%,#10B981_30%,transparent_60%,#D4AF37_100%)] blur-2xl rounded-3xl pointer-events-none"
              />

              {portraitHovered && (
                <>
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: [0, 1, 0], y: -50, x: -24 }}
                    transition={{ duration: 2, repeat: Infinity, ease: "easeOut" }}
                    className="absolute top-1/4 -left-4 w-1.5 h-1.5 bg-champagne rounded-full blur-[1px] shadow-[0_0_8px_#D4AF37] pointer-events-none z-30"
                  />
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: [0, 1, 0], y: -60, x: 28 }}
                    transition={{ duration: 2.4, repeat: Infinity, ease: "easeOut", delay: 0.3 }}
                    className="absolute bottom-1/3 -right-4 w-2 h-2 bg-gold rounded-full blur-[1px] shadow-[0_0_10px_#D4AF37] pointer-events-none z-30"
                  />
                </>
              )}

              <motion.div
                ref={portraitRef}
                style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
                onMouseMove={(e) => {
                  if (!portraitRef.current) return;
                  const rect = portraitRef.current.getBoundingClientRect();
                  mouseX.set((e.clientX - rect.left) / rect.width - 0.5);
                  mouseY.set((e.clientY - rect.top) / rect.height - 0.5);
                  spotX.set(e.clientX - rect.left);
                  spotY.set(e.clientY - rect.top);
                }}
                onMouseEnter={() => setPortraitHovered(true)}
                onMouseLeave={() => {
                  setPortraitHovered(false);
                  mouseX.set(0);
                  mouseY.set(0);
                }}
                className="relative p-3.5 border border-edge/45 rounded-sm bg-card/85 backdrop-blur-xl shadow-[0_25px_70px_rgba(0,0,0,0.95)] cursor-pointer group transition-colors duration-500 hover:border-gold/80"
              >
                <div className="absolute inset-0 rounded-sm pointer-events-none overflow-hidden">
                  <motion.div
                    animate={{ x: portraitHovered ? ["-100%", "200%"] : "-100%" }}
                    transition={{ duration: 1.8, repeat: Infinity, ease: "linear" }}
                    className="w-1/2 h-full bg-gradient-to-r from-transparent via-gold/25 to-transparent skew-x-12"
                  />
                </div>

                <div className="pointer-events-none">
                  <div className="absolute top-0 left-0 w-6 h-6 border-t-2 border-l-2 border-gold shadow-[0_0_10px_rgba(212,175,55,0.4)]" />
                  <div className="absolute top-0 right-0 w-6 h-6 border-t-2 border-r-2 border-gold shadow-[0_0_10px_rgba(212,175,55,0.4)]" />
                  <div className="absolute bottom-0 left-0 w-6 h-6 border-b-2 border-l-2 border-gold shadow-[0_0_10px_rgba(212,175,55,0.4)]" />
                  <div className="absolute bottom-0 right-0 w-6 h-6 border-b-2 border-r-2 border-gold shadow-[0_0_10px_rgba(212,175,55,0.4)]" />
                </div>

                <div className="relative overflow-hidden w-[290px] sm:w-[350px] aspect-[4/5] bg-[radial-gradient(circle_at_50%_28%,#1e293b_0%,#0f172a_58%,#0b1120_100%)] rounded-sm">
                  <Image
                    src={assetPath("/images/murali-portrait.webp")}
                    alt="Mutyala Murali"
                    width={662}
                    height={773}
                    className="w-full h-full object-cover object-top filter brightness-[0.95] contrast-[1.06] group-hover:brightness-105 group-hover:contrast-[1.12] transition-all duration-700 ease-out"
                  />
                  <motion.div
                    className="absolute inset-0 pointer-events-none mix-blend-overlay transition-opacity duration-300"
                    style={{ background: spotlightBg, opacity: portraitHovered ? 1 : 0 }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent pointer-events-none" />

                  <div className="absolute bottom-4 right-4 z-20 flex flex-col items-end select-none">
                    <span className="font-script text-2xl sm:text-3xl text-champagne drop-shadow-[0_0_12px_rgba(243,219,179,0.5)] group-hover:text-white transition-colors">
                      Mutyala Murali
                    </span>
                    <div className="w-full h-[1px] bg-gradient-to-r from-gold via-cream/70 to-transparent shadow-[0_0_8px_rgba(212,175,55,0.4)] mt-1" />
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      <div className="border-y border-edge/25 py-4 overflow-hidden bg-panel">
        <div className="animate-marquee flex items-center gap-4">
          {[...portfolioData.techMarquee, ...portfolioData.techMarquee].map((tech, idx) => (
            <span
              key={`${tech}-${idx}`}
              className="px-4 py-1.5 border border-emerald/35 bg-emerald/[0.08] font-mono-tech text-[11px] uppercase tracking-[0.18em] text-emerald-bright whitespace-nowrap"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>
    </>
  );
}
