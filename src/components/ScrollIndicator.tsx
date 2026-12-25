"use client";

import { motion, useReducedMotion } from "framer-motion";

export default function ScrollIndicator() {
  const prefersReducedMotion = useReducedMotion();

  const handleClick = () => {
    const home = document.getElementById("home");
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (home) {
      home.scrollIntoView({
        behavior: reduced ? "auto" : "smooth",
        block: "start",
      });
    } else {
      window.scrollTo({ top: 0, behavior: reduced ? "auto" : "smooth" });
    }
  };

  return (
    <div className="hidden md:flex justify-center pt-6">
      <button
        type="button"
        onClick={handleClick}
        aria-label="Scroll indicator — return to Home"
        className="flex flex-col items-center gap-1.5 text-secondary/90 hover:text-secondary transition-colors cursor-pointer"
      >
        <span className="text-[10px] uppercase tracking-[0.28em] font-semibold headline-font">
          Scroll
        </span>
        {/* Fixed-height container + GPU scaleY prevents document height shifts on tablet/desktop */}
        <div className="h-8 flex items-start justify-center">
          {prefersReducedMotion ? (
            <div className="w-px h-7 bg-gradient-to-b from-secondary to-transparent" />
          ) : (
            <motion.div
              animate={{ scaleY: [1, 0.6, 1] }}
              transition={{
                duration: 2.2,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="w-px h-7 origin-top bg-gradient-to-b from-secondary to-transparent"
            />
          )}
        </div>
      </button>
    </div>
  );
}
