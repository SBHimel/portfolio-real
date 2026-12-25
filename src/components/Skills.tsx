"use client";

import { useState } from "react";
import { Code2, Compass, Database, Layers, Server, Wrench } from "lucide-react";
import {
  areasOfFocus,
  coreSkillNames,
  skillsData,
  type SkillCategory,
} from "@/data/skills";

type SkillFilter = "Core" | "All" | "Frontend" | "Backend" | "Database" | "Tools";

const skillFilters: { key: SkillFilter; label: string; category?: SkillCategory }[] = [
  { key: "Core", label: "Core" },
  { key: "All", label: "All" },
  { key: "Frontend", label: "Frontend", category: "Frontend Development" },
  { key: "Backend", label: "Backend", category: "Backend Development" },
  { key: "Database", label: "Database", category: "Database & Data Management" },
  { key: "Tools", label: "Tools", category: "Development Tools" },
];

const categoryIcons: Record<SkillCategory, typeof Code2> = {
  "Frontend Development": Code2,
  "Backend Development": Server,
  "Database & Data Management": Database,
  "Development Tools": Wrench,
};

export default function Skills() {
  const [activeFilter, setActiveFilter] = useState<SkillFilter>("Core");

  const filteredSkills = skillsData.filter((skill) => {
    if (activeFilter === "Core") return coreSkillNames.includes(skill.name);
    if (activeFilter === "All") return true;
    const match = skillFilters.find((f) => f.key === activeFilter);
    return match?.category ? skill.category === match.category : true;
  });

  return (
    <section
      id="skills"
      className="py-10 md:py-16 scroll-mt-20 border-t border-white/5"
    >
      <div className="space-y-6 md:space-y-8">
        <div className="space-y-2 max-w-2xl">
          <p className="text-xs font-mono uppercase tracking-widest text-secondary">
            Technical Skills
          </p>
          <h2 className="headline-font text-2xl sm:text-3xl md:text-4xl font-bold text-white tracking-tight">
            Core <span className="text-secondary">Development Toolkit</span>
          </h2>
          <p className="text-on-surface-variant text-sm sm:text-base">
            Technologies, backend tools, and data management foundations across
            frontend, server, database, and development workflows.
          </p>
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap gap-2" role="tablist" aria-label="Skill filters">
          {skillFilters.map((filter) => (
            <button
              key={filter.key}
              type="button"
              role="tab"
              aria-selected={activeFilter === filter.key}
              onClick={() => setActiveFilter(filter.key)}
              className={`px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-medium border transition-colors cursor-pointer ${
                activeFilter === filter.key
                  ? "bg-secondary/15 border-secondary/50 text-white"
                  : "bg-white/[0.03] border-white/10 text-white/65 hover:text-white hover:border-white/25"
              }`}
            >
              {filter.label}
            </button>
          ))}
        </div>

        {/* Skills Grid (2 columns on mobile to keep height compact) */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
          {filteredSkills.map((skill) => {
            const Icon = categoryIcons[skill.category] || Layers;

            return (
              <div
                key={skill.name}
                className="rounded-xl sm:rounded-2xl bg-white/[0.03] border border-white/10 p-3.5 sm:p-4 flex flex-col justify-between gap-2 hover:border-secondary/30 transition-colors"
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <div className="w-8 h-8 rounded-lg bg-white/[0.05] border border-white/10 flex items-center justify-center text-secondary shrink-0">
                    <Icon size={16} />
                  </div>
                  <div className="min-w-0">
                    <h3 className="headline-font text-sm sm:text-base font-bold text-white truncate">
                      {skill.name}
                    </h3>
                    <p className="text-[10px] font-mono text-white/45 truncate hidden sm:block">
                      {skill.category}
                    </p>
                  </div>
                </div>

                <p className="text-[11px] sm:text-xs text-on-surface-variant leading-snug line-clamp-2">
                  {skill.description}
                </p>
              </div>
            );
          })}
        </div>

        {/* Areas of Focus */}
        <div className="rounded-2xl bg-white/[0.02] border border-white/10 p-4 sm:p-6 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
            <h3 className="headline-font text-base sm:text-lg font-bold text-white flex items-center gap-2">
              <Compass size={17} className="text-secondary" />
              Areas of Focus
            </h3>
            <span className="text-[11px] font-mono text-white/50">
              Broader engineering directions
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-2.5">
            {areasOfFocus.map((area) => (
              <div
                key={area.title}
                className="rounded-xl bg-white/[0.03] border border-white/10 p-3 space-y-1"
              >
                <p className="text-xs sm:text-sm font-semibold text-white">
                  {area.title}
                </p>
                <p className="text-[11px] text-on-surface-variant leading-snug">
                  {area.summary}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
