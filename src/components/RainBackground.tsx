"use client";

import { motion, useReducedMotion } from "framer-motion";
import { useMemo } from "react";

export default function RainBackground() {
  const prefersReducedMotion = useReducedMotion();

  const drops = useMemo(
    () =>
      Array.from({ length: 14 }, (_, i) => ({
        id: i,
        left: `${6 + ((i * 7) % 88)}%`,
        delay: (i % 6) * 1.1,
        duration: 5.5 + (i % 4) * 1.2,
        desktopOnly: i >= 6,
      })),
    []
  );

  if (prefersReducedMotion) return null;

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none z-[1] overflow-hidden"
    >
      {drops.map((drop) => (
        <motion.div
          key={drop.id}
          initial={{ y: "-8vh", opacity: 0 }}
          animate={{ y: "108vh", opacity: [0, 0.14, 0.14, 0] }}
          transition={{
            duration: drop.duration,
            repeat: Infinity,
            ease: "linear",
            delay: drop.delay,
          }}
          className={`absolute w-px h-7 bg-white/30 rounded-full ${
            drop.desktopOnly ? "hidden md:block" : ""
          }`}
          style={{ left: drop.left }}
        />
      ))}
    </div>
  );
}
