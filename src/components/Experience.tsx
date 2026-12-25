import { CheckCircle2, FolderGit2 } from "lucide-react";
import { experienceData } from "@/data/experience";

export default function Experience() {
  return (
    <section id="experience" className="py-10 md:py-16 scroll-mt-20 border-t border-white/5">
      <div className="space-y-6 md:space-y-8">
        <div className="space-y-2 max-w-2xl">
          <p className="text-xs font-mono uppercase tracking-widest text-secondary">
            Practical Track Record
          </p>
          <h2 className="headline-font text-2xl sm:text-3xl md:text-4xl font-bold text-white tracking-tight">
            Project-Based <span className="text-secondary">Experience</span>
          </h2>
          <p className="text-on-surface-variant text-sm sm:text-base">
            Hands-on software engineering practice built through structured
            assignments, full-stack builds, and backend API projects rather than
            claimed industry employment.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          {experienceData.map((item) => (
            <div
              key={item.roleTitle}
              className="rounded-2xl bg-white/[0.03] border border-white/10 p-5 flex flex-col gap-3 hover:border-secondary/30 transition-colors"
            >
              <div className="space-y-1">
                <span className="inline-flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-wider text-secondary">
                  <FolderGit2 size={13} />
                  {item.period}
                </span>
                <h3 className="headline-font text-lg font-bold text-white">
                  {item.roleTitle}
                </h3>
                <p className="text-[11px] font-mono text-white/55">
                  {item.context}
                </p>
              </div>

              <p className="text-xs sm:text-sm text-on-surface-variant leading-relaxed">
                {item.summary}
              </p>

              <ul className="space-y-1.5 pt-2 border-t border-white/10 mt-auto">
                {item.highlights.map((highlight) => (
                  <li
                    key={highlight}
                    className="flex items-start gap-2 text-xs text-white/80 leading-relaxed"
                  >
                    <CheckCircle2
                      size={14}
                      className="text-emerald-400 shrink-0 mt-0.5"
                    />
                    <span>{highlight}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
