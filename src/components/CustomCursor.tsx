"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

type CursorMode = "default" | "link" | "hidden";

const INTERACTIVE = "a,button,[role=button],label,summary";
const TEXT_FIELD = "input,textarea,select";

export function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const [mode, setMode] = useState<CursorMode>("hidden");
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const ringX = useSpring(x, { damping: 30, stiffness: 350, mass: 0.5 });
  const ringY = useSpring(y, { damping: 30, stiffness: 350, mass: 0.5 });

  useEffect(() => {
    const fine = window.matchMedia("(pointer: fine)").matches;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!fine || reduce) return;

    setEnabled(true);
    document.documentElement.classList.add("custom-cursor");

    const onMove = (e: MouseEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
      const target = e.target instanceof Element ? e.target : null;
      if (!target) return;
      if (target.closest(TEXT_FIELD)) setMode("hidden");
      else if (target.closest(INTERACTIVE)) setMode("link");
      else setMode("default");
    };
    const onLeave = () => setMode("hidden");

    window.addEventListener("mousemove", onMove);
    document.documentElement.addEventListener("mouseleave", onLeave);
    return () => {
      window.removeEventListener("mousemove", onMove);
      document.documentElement.removeEventListener("mouseleave", onLeave);
      document.documentElement.classList.remove("custom-cursor");
    };
  }, [x, y]);

  if (!enabled) return null;

  const hidden = mode === "hidden";
  const isLink = mode === "link";

  return (
    <>
      <motion.div
        aria-hidden="true"
        className="fixed top-0 left-0 z-[100] pointer-events-none"
        style={{ x: ringX, y: ringY }}
      >
        <div
          className={`-translate-x-1/2 -translate-y-1/2 rounded-full border transition-[width,height,opacity,background-color,border-color] duration-200 ease-out ${
            isLink
              ? "w-12 h-12 border-emerald bg-emerald/15 shadow-[0_0_20px_rgba(16,185,129,0.35)]"
              : "w-8 h-8 border-emerald/60 bg-transparent"
          } ${hidden ? "opacity-0" : "opacity-100"}`}
        />
      </motion.div>
      <motion.div
        aria-hidden="true"
        className="fixed top-0 left-0 z-[100] pointer-events-none"
        style={{ x, y }}
      >
        <div
          className={`-translate-x-1/2 -translate-y-1/2 w-1.5 h-1.5 rounded-full bg-emerald-bright shadow-[0_0_10px_#10B981] transition-opacity duration-150 ${
            hidden || isLink ? "opacity-0" : "opacity-100"
          }`}
        />
      </motion.div>
    </>
  );
}
