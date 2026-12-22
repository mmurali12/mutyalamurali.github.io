"use client";

import { useEffect, useId, useRef, useState } from "react";
import { Sparkles, Menu, X } from "lucide-react";
import { BrandMark } from "@/components/BrandMark";
import { portfolioData } from "@/data/portfolio";

interface NavbarProps {
  onOpenAura: () => void;
}

const NAV_LINKS = [
  { label: "ABOUT", href: "#about" },
  { label: "ARSENAL", href: "#capabilities" },
  { label: "PROJECTS", href: "#projects" },
  { label: "LAB", href: "#engine" },
  { label: "EXPERIENCE", href: "#journey" },
  { label: "EDUCATION", href: "#education" },
  { label: "INSIGHTS", href: "#learning" },
];

const SECTION_IDS = NAV_LINKS.map((link) => link.href.slice(1));

const [firstName, ...restOfName] = portfolioData.brand.name.split(" ");
const lastName = restOfName.join(" ");

// Keep in sync with --breakpoint-menu in globals.css
const MENU_QUERY = "(min-width: 1180px)";

export function Navbar({ onOpenAura }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [active, setActive] = useState("");
  const burgerRef = useRef<HTMLButtonElement>(null);
  const menuId = useId();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Highlight the section crossing a thin band near the middle of the viewport
  useEffect(() => {
    const sections = SECTION_IDS.map((id) => document.getElementById(id)).filter(
      (section): section is HTMLElement => section !== null,
    );
    const visible = new Set<string>();
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) visible.add(entry.target.id);
          else visible.delete(entry.target.id);
        });
        setActive(SECTION_IDS.filter((id) => visible.has(id)).pop() ?? "");
      },
      { rootMargin: "-40% 0px -55% 0px" },
    );
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const mq = window.matchMedia(MENU_QUERY);
    const onChange = () => {
      if (mq.matches) setMobileOpen(false);
    };
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setMobileOpen(false);
      burgerRef.current?.focus();
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [mobileOpen]);

  const openAura = () => {
    setMobileOpen(false);
    onOpenAura();
  };

  return (
    <header
      className={`fixed top-0 inset-x-0 z-40 transition-all duration-300 ${
        scrolled
          ? "bg-panel/92 backdrop-blur-xl border-b border-gold/25 py-3.5 shadow-[0_12px_40px_rgba(2,6,23,0.85)]"
          : "bg-gradient-to-b from-canvas/85 to-transparent py-5"
      }`}
    >
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:px-4 focus:py-2 focus:bg-emerald focus:text-canvas focus:text-[11px] focus:font-semibold focus:tracking-[0.2em]"
      >
        SKIP TO CONTENT
      </a>

      <div className="max-w-7xl mx-auto px-4 sm:px-10 flex items-center justify-between gap-3 sm:gap-4">
        <a
          href="#"
          aria-label={`${portfolioData.brand.name}, back to top`}
          className="group shrink-0 flex items-center gap-2 sm:gap-2.5"
        >
          <BrandMark className="h-[30px] w-[30px] sm:h-9 sm:w-9 shrink-0 transition-[filter] duration-300 group-hover:drop-shadow-[0_0_8px_rgba(52,211,153,0.6)]" />
          <span className="font-display text-base sm:text-xl leading-none tracking-[0.1em] uppercase whitespace-nowrap">
            <span className="text-ivory transition-colors duration-300 group-hover:text-champagne">{firstName}</span>{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-b from-[#F7E7C4] via-[#D4AF37] to-[#A8832A] drop-shadow-[0_0_10px_rgba(212,175,55,0.3)] transition-[filter] duration-300 group-hover:brightness-125">
              {lastName}
            </span>
          </span>
        </a>

        <nav
          aria-label="Primary"
          className="hidden menu:flex items-center justify-center gap-4 xl:gap-8 text-[11px] tracking-[0.18em] xl:tracking-[0.26em] font-light uppercase text-cream [text-shadow:0_1px_8px_rgba(0,0,0,0.9)]"
        >
          {NAV_LINKS.map((item) => {
            const isActive = active === item.href.slice(1);
            return (
              <a
                key={item.href}
                href={item.href}
                aria-current={isActive ? "location" : undefined}
                className={`relative group py-1 transition-colors duration-300 hover:text-emerald-bright ${
                  isActive ? "text-emerald-bright" : ""
                }`}
              >
                {item.label}
                <span
                  className={`absolute bottom-0 left-0 h-[1px] bg-emerald transition-all duration-300 group-hover:w-full ${
                    isActive ? "w-full" : "w-0"
                  }`}
                />
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-2 sm:gap-3">
          <button
            type="button"
            onClick={openAura}
            className="inline-flex items-center gap-1.5 px-3 sm:px-3.5 py-2 border border-gold/45 bg-card/85 hover:border-emerald hover:shadow-[0_0_16px_rgba(16,185,129,0.28)] text-[11px] tracking-[0.2em] uppercase whitespace-nowrap text-champagne transition-all cursor-pointer"
          >
            <Sparkles className="w-3.5 h-3.5 text-emerald-bright" />
            <span className="max-[380px]:sr-only">AURA</span>
          </button>

          <a
            href="#contact"
            className="hidden sm:inline-flex items-center gap-2 whitespace-nowrap text-[11px] tracking-[0.24em] font-semibold uppercase py-2 px-4 border border-emerald bg-emerald text-canvas hover:bg-emerald-bright hover:shadow-[0_0_20px_rgba(16,185,129,0.4)] transition-all duration-300"
          >
            <span>LET&apos;S CONNECT</span>
            <span className="text-xs text-canvas">↗</span>
          </a>

          <button
            ref={burgerRef}
            type="button"
            onClick={() => setMobileOpen((open) => !open)}
            className="menu:hidden flex h-10 w-10 shrink-0 items-center justify-center border border-edge/50 bg-card/80 text-cream hover:border-gold"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            aria-controls={mobileOpen ? menuId : undefined}
          >
            {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav
          id={menuId}
          aria-label="Mobile"
          className="menu:hidden mx-4 sm:mx-6 mt-2 max-h-[calc(100dvh-5.5rem)] overflow-y-auto border border-edge/40 bg-card/95 backdrop-blur-md shadow-[0_18px_40px_rgba(0,0,0,0.7)]"
        >
          <div className="flex flex-col py-2 text-[11px] tracking-[0.24em] uppercase text-fog">
            {NAV_LINKS.map((item) => {
              const isActive = active === item.href.slice(1);
              return (
                <a
                  key={item.href}
                  href={item.href}
                  aria-current={isActive ? "location" : undefined}
                  onClick={() => setMobileOpen(false)}
                  className={`px-5 py-3 border-b border-edge/20 hover:bg-raised hover:text-ivory ${
                    isActive ? "text-emerald-bright border-l-2 border-l-emerald" : ""
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
            <a
              href="#contact"
              onClick={() => setMobileOpen(false)}
              className="px-5 py-3 text-gold hover:bg-raised"
            >
              LET&apos;S CONNECT ↗
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
