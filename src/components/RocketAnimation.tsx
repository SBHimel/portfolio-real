"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGsap } from "@/hooks/useGsap";
import { Rocket } from "lucide-react";

export default function RocketAnimation() {
  const rocketRef = useRef<HTMLDivElement>(null);

  useGsap(() => {
    const el = rocketRef.current;
    if (!el) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (reducedMotion) {
      gsap.set(el, { x: 0, y: 0, opacity: 0.28, rotate: 0 });
      return;
    }

    const tl = gsap.timeline();

    // Subtle one-time launch into a gentle resting hover in the Hero corner
    tl.fromTo(
      el,
      { x: -36, y: 42, opacity: 0, scale: 0.85, rotate: 12 },
      {
        x: 0,
        y: 0,
        opacity: 0.35,
        scale: 1,
        rotate: 0,
        duration: 1.4,
        ease: "power2.out",
      }
    ).to(el, {
      y: -8,
      duration: 3.2,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut",
    });
  }, []);

  return (
    <div
      aria-hidden="true"
      className="hidden sm:block absolute inset-0 overflow-hidden pointer-events-none z-0"
    >
      <div
        ref={rocketRef}
        className="absolute top-24 right-8 lg:right-14 w-9 h-9 text-secondary/40"
      >
        <Rocket className="w-full h-full rotate-[45deg]" />
      </div>
    </div>
  );
}
