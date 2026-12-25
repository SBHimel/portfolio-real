"use client";

import { useEffect, useRef, useState } from "react";
import {
  BookOpenText,
  Briefcase,
  Cpu,
  Feather,
  FolderGit2,
  GraduationCap,
  Home,
  Mail,
  User2,
} from "lucide-react";

const railItems = [
  { id: "home", label: "Home", shortLabel: "Home", icon: Home },
  { id: "about-me", label: "About", shortLabel: "About", icon: User2 },
  { id: "projects", label: "Projects", shortLabel: "Work", icon: FolderGit2 },
  { id: "skills", label: "Skills", shortLabel: "Skills", icon: Cpu },
  { id: "education", label: "Education", shortLabel: "Edu", icon: GraduationCap },
  { id: "experience", label: "Experience", shortLabel: "Exp", icon: Briefcase },
  { id: "blog", label: "Blog", shortLabel: "Blog", icon: BookOpenText },
  { id: "beyond-the-code", label: "Beyond Code", shortLabel: "More", icon: Feather },
  { id: "contact-me", label: "Contact", shortLabel: "Mail", icon: Mail },
];

export default function MobileLeftRail() {
  const [activeId, setActiveId] = useState("home");
  const activeIdRef = useRef("home");

  useEffect(() => {
    const updateActive = (nextId: string) => {
      if (activeIdRef.current !== nextId) {
        activeIdRef.current = nextId;
        setActiveId(nextId);
      }
    };

    const sections = railItems
      .map((item) => document.getElementById(item.id))
      .filter((el): el is HTMLElement => el !== null);

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            updateActive(entry.target.id);
            break;
          }
        }
      },
      {
        rootMargin: "-30% 0px -60% 0px",
        threshold: 0,
      }
    );

    sections.forEach((section) => observer.observe(section));

    let rafPending = false;
    const handleScrollEdge = () => {
      if (rafPending) return;
      rafPending = true;
      requestAnimationFrame(() => {
        rafPending = false;
        if (window.scrollY < 40) {
          updateActive("home");
        } else if (
          window.innerHeight + window.scrollY >=
          document.documentElement.scrollHeight - 40
        ) {
          updateActive("contact-me");
        }
      });
    };

    window.addEventListener("scroll", handleScrollEdge, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", handleScrollEdge);
    };
  }, []);

  const handleNavigate = (id: string) => {
    activeIdRef.current = id;
    setActiveId(id);
    const target = document.getElementById(id);
    if (!target) return;
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    target.scrollIntoView({
      behavior: reduced ? "auto" : "smooth",
      block: "start",
    });
  };

  return (
    <nav
      aria-label="Mobile section navigation rail"
      className="md:hidden fixed left-1.5 top-20 z-40 rounded-2xl bg-background/95 border border-white/10 p-1 shadow-xl"
    >
      <ul className="flex flex-col gap-0.5">
        {railItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeId === item.id;
          return (
            <li key={item.id}>
              <button
                type="button"
                onClick={() => handleNavigate(item.id)}
                aria-label={item.label}
                aria-current={isActive ? "true" : undefined}
                className={`w-10 min-[410px]:w-24 flex flex-col min-[410px]:flex-row items-center justify-center min-[410px]:justify-start gap-0.5 min-[410px]:gap-1.5 px-1 min-[410px]:px-2 py-1.5 rounded-xl border text-center transition-colors cursor-pointer ${
                  isActive
                    ? "bg-secondary/15 border-secondary/40 text-secondary"
                    : "border-transparent text-white/65 hover:text-white hover:bg-white/[0.04]"
                }`}
              >
                <Icon size={14} className="shrink-0" />
                <span className="min-[410px]:hidden text-[8px] font-mono leading-none tracking-tight">
                  {item.shortLabel}
                </span>
                <span className="hidden min-[410px]:inline text-[10px] font-medium truncate">
                  {item.label}
                </span>
              </button>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
