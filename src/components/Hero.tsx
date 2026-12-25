"use client";

import Link from "next/link";
import { ArrowDownRight, Download, ExternalLink, Mail } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "./Icons";
import { profileData } from "@/data/profile";

export default function Hero() {
  return (
    <div className="lg:col-span-7 flex flex-col justify-center items-start text-left relative z-10 min-w-0">
      <div className="space-y-6 max-w-2xl w-full">
        <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-white/[0.04] border border-white/10">
          <span className="w-2 h-2 rounded-full bg-secondary shrink-0" />
          <span className="text-xs font-mono uppercase tracking-wider text-on-surface-variant">
            {profileData.designation}
          </span>
        </div>

        <div className="space-y-3">
          <h1 className="headline-font text-4xl sm:text-5xl md:text-6xl xl:text-7xl font-bold tracking-tight text-white leading-[1.08]">
            I&apos;m{" "}
            <span className="text-secondary">{profileData.name}</span>.
          </h1>
          <p className="text-sm sm:text-base font-mono text-white/70">
            {profileData.focusLine}
          </p>
        </div>

        <div className="space-y-3 text-on-surface-variant text-base sm:text-lg leading-relaxed max-w-xl">
          <p>{profileData.heroIntro[1]}</p>
          <p className="text-white/75 text-sm sm:text-base">
            {profileData.heroIntro[2]}
          </p>
        </div>

        {/* Primary Action Buttons */}
        <div className="flex flex-wrap items-center gap-3 pt-2">
          <Link
            href="/#projects"
            className="inline-flex items-center justify-center gap-2 bg-secondary text-white headline-font font-semibold px-6 py-3.5 rounded-xl hover:brightness-110 hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200 motion-reduce:transform-none text-sm sm:text-base"
          >
            Featured Projects
            <ArrowDownRight size={18} />
          </Link>

          <Link
            href="/#contact-me"
            className="inline-flex items-center justify-center gap-2 bg-white/[0.05] border border-white/15 text-white headline-font font-semibold px-6 py-3.5 rounded-xl hover:border-secondary/50 hover:bg-white/[0.08] hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200 motion-reduce:transform-none text-sm sm:text-base"
          >
            <Mail size={17} />
            Contact Me
          </Link>

          {profileData.resumeUrl && (
            <div className="inline-flex items-center rounded-xl bg-white/[0.03] border border-white/10 overflow-hidden">
              <a
                href={profileData.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-3.5 text-sm font-medium text-white/90 hover:text-secondary hover:bg-white/[0.04] transition-colors"
              >
                <Download size={16} />
                Download CV
              </a>
              <span className="w-px h-5 bg-white/10" aria-hidden="true" />
              <a
                href={profileData.resumeViewUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="View Resume in Google Drive"
                title="View Resume"
                className="inline-flex items-center px-3 py-3.5 text-white/60 hover:text-secondary hover:bg-white/[0.04] transition-colors"
              >
                <ExternalLink size={15} />
              </a>
            </div>
          )}
        </div>

        {/* Social Profile Links */}
        <div className="flex flex-wrap items-center gap-4 pt-3 border-t border-white/10">
          <a
            href="https://github.com/SBHimel"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-sm text-white/75 hover:text-secondary transition-colors"
          >
            <GithubIcon size={18} />
            <span>GitHub</span>
          </a>
          <a
            href="https://www.linkedin.com/in/sbhimel/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-sm text-white/75 hover:text-secondary transition-colors"
          >
            <LinkedinIcon size={18} />
            <span>LinkedIn</span>
          </a>
          <span className="text-white/25 text-xs font-mono hidden sm:inline">
            · {profileData.location}
          </span>
        </div>
      </div>
    </div>
  );
}
