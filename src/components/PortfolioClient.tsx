"use client";

import { useState } from "react";
import { Navbar } from "@/components/Navbar";
import { AuraAssistant } from "@/components/AuraAssistant";
import { CustomCursor } from "@/components/CustomCursor";
import { HeroSection } from "@/components/sections/HeroSection";
import { ImpactSection } from "@/components/sections/ImpactSection";
import { AboutSection } from "@/components/sections/AboutSection";
import { CapabilitiesSection } from "@/components/sections/CapabilitiesSection";
import { ProjectsSection } from "@/components/sections/ProjectsSection";
import { ArchitectureLabSection } from "@/components/sections/ArchitectureLabSection";
import { ExperienceSection } from "@/components/sections/ExperienceSection";
import { EducationSection } from "@/components/sections/EducationSection";
import { LearningSection } from "@/components/sections/LearningSection";
import { ContactSection } from "@/components/sections/ContactSection";

export function PortfolioClient() {
  const [auraOpen, setAuraOpen] = useState(false);

  return (
    <div className="min-h-screen bg-canvas text-ivory relative overflow-x-hidden">
      <div className="fixed inset-0 cinema-film-grain pointer-events-none z-30" />

      {/* Ambient emerald and gold glows */}
      <div className="fixed top-20 left-1/6 w-[30rem] h-[30rem] bg-emerald rounded-full blur-[180px] animate-gold-pulse pointer-events-none" />
      <div className="fixed bottom-10 right-1/6 w-[26rem] h-[26rem] bg-gold rounded-full blur-[180px] opacity-10 pointer-events-none" />

      <CustomCursor />
      <Navbar onOpenAura={() => setAuraOpen(true)} />
      <AuraAssistant open={auraOpen} onClose={() => setAuraOpen(false)} />

      <main id="main-content" tabIndex={-1} className="outline-none">
        <HeroSection />
        <ImpactSection />
        <AboutSection />
        <CapabilitiesSection />
        <ProjectsSection />
        <ArchitectureLabSection />
        <ExperienceSection />
        <EducationSection />
        <LearningSection />
        <ContactSection />
      </main>
    </div>
  );
}
