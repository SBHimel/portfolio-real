"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";

const navItems = [
  { id: "home", label: "Home" },
  { id: "about-me", label: "About" },
  { id: "video-resume", label: "Video Resume" },
  { id: "projects", label: "Projects" },
  { id: "skills", label: "Skills" },
  { id: "education", label: "Education" },
  { id: "experience", label: "Experience" },
  { id: "blog", label: "Blog" },
  { id: "beyond-the-code", label: "Beyond the Code" },
  { id: "contact-me", label: "Contact" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const menuContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsOpen(false);
    };
    const handleResize = () => {
      if (window.innerWidth >= 1280) setIsOpen(false);
    };
    const handleClickOutside = (e: MouseEvent) => {
      if (
        menuContainerRef.current &&
        !menuContainerRef.current.contains(e.target as Node)
      ) {
        setIsOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("resize", handleResize);
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("resize", handleResize);
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  return (
    <header className="fixed top-0 left-0 w-full z-50 border-b border-white/10 bg-background/90 backdrop-blur-xl">
      <nav
        ref={menuContainerRef}
        aria-label="Main navigation"
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4 relative"
      >
        <Link
          href="/#home"
          onClick={() => setIsOpen(false)}
          className="text-white headline-font font-bold text-lg flex items-center gap-2 shrink-0 group"
        >
          <svg
            className="w-5 h-5 text-secondary group-hover:scale-105 transition-transform"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            aria-hidden="true"
          >
            <path
              d="M13 10V3L4 14h7v7l9-11h-7z"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
            />
          </svg>
          <span>S.B. Himel</span>
        </Link>

        {/* Desktop Navigation (1280px+ so all 10 links fit cleanly on one row without wrapping) */}
        <ul className="hidden xl:flex items-center gap-5 text-xs font-medium text-on-surface-variant">
          {navItems.map((item) => (
            <li key={item.id} className="shrink-0">
              <Link
                href={`/#${item.id}`}
                className="hover:text-secondary transition-colors py-1.5 whitespace-nowrap"
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>

        {/* Compact Toggle (tablet only: 768px–1279px; mobile <768px uses MobileLeftRail) */}
        <button
          type="button"
          onClick={() => setIsOpen((prev) => !prev)}
          aria-expanded={isOpen}
          aria-controls="compact-nav-dropdown"
          aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
          className="hidden md:inline-flex xl:hidden items-center justify-center text-white w-10 h-10 rounded-lg bg-white/[0.05] border border-white/15 hover:border-secondary/50 transition-colors cursor-pointer"
        >
          {isOpen ? (
            <X size={20} className="pointer-events-none" />
          ) : (
            <Menu size={20} className="pointer-events-none" />
          )}
        </button>

        {/* Small Compact Dropdown Menu (tablet only: 768px–1279px) */}
        {isOpen && (
          <div
            id="compact-nav-dropdown"
            role="menu"
            aria-label="Section navigation"
            className="hidden md:block xl:hidden absolute right-4 sm:right-6 lg:right-8 top-[4.25rem] w-60 max-w-[calc(100vw-2rem)] max-h-[70vh] overflow-y-auto rounded-2xl bg-surface-container-low/95 backdrop-blur-xl border border-white/15 p-2 shadow-2xl"
          >
            <ul className="flex flex-col gap-0.5">
              {navItems.map((item) => (
                <li key={item.id}>
                  <Link
                    href={`/#${item.id}`}
                    role="menuitem"
                    onClick={() => setIsOpen(false)}
                    className="block px-3.5 py-2 rounded-xl text-sm font-medium text-white/85 hover:text-secondary hover:bg-white/[0.05] transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        )}
      </nav>
    </header>
  );
}
