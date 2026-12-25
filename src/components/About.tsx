import { Code2, Database, Feather, GraduationCap } from "lucide-react";
import { profileData } from "@/data/profile";

const highlights = [
  {
    icon: Code2,
    label: "Core Focus",
    value: "Backend APIs & Full-Stack Web Apps",
  },
  {
    icon: Database,
    label: "Databases",
    value: "MongoDB & PostgreSQL (SQL)",
  },
  {
    icon: GraduationCap,
    label: "Learning Track",
    value: "PH Level 1 Done · Level 2 Active",
  },
  {
    icon: Feather,
    label: "Creative Side",
    value: "Creative Writing & The Hidden Chapter",
  },
];

export default function About() {
  return (
    <section id="about-me" className="py-10 md:py-16 scroll-mt-20 border-t border-white/5">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-start">
        <div className="lg:col-span-7 space-y-4">
          <div className="space-y-2">
            <p className="text-xs font-mono uppercase tracking-widest text-secondary">
              About Me
            </p>
            <h2 className="headline-font text-2xl sm:text-3xl md:text-4xl font-bold text-white tracking-tight">
              Learning by building, with focus on the{" "}
              <span className="text-secondary">backend and data layer</span>.
            </h2>
          </div>

          <div className="space-y-3 text-on-surface-variant text-sm sm:text-base leading-relaxed">
            {profileData.aboutParagraphs.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </div>
        </div>

        <div className="lg:col-span-5 grid grid-cols-2 lg:grid-cols-1 gap-3">
          {highlights.map((item) => (
            <div
              key={item.label}
              className="rounded-2xl bg-white/[0.03] border border-white/10 p-3.5 sm:p-4 flex flex-col sm:flex-row items-start gap-2.5 sm:gap-3.5 hover:border-secondary/30 transition-colors"
            >
              <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-lg bg-secondary/10 border border-secondary/20 flex items-center justify-center text-secondary shrink-0">
                <item.icon size={17} />
              </div>
              <div className="min-w-0">
                <p className="text-[10px] sm:text-xs font-mono uppercase tracking-wider text-white/50">
                  {item.label}
                </p>
                <p className="text-xs sm:text-sm font-medium text-white mt-0.5 leading-snug">
                  {item.value}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
