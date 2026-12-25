import { ArrowUpRight, Feather, Sparkles } from "lucide-react";
import { GithubIcon } from "./Icons";
import { beyondCodeData } from "@/data/beyondCode";

export default function BeyondCode() {
  const { featuredExperiment, creativeFocus } = beyondCodeData;

  return (
    <section
      id="beyond-the-code"
      className="py-10 md:py-16 scroll-mt-20 border-t border-white/5"
    >
      <div className="space-y-6 md:space-y-8">
        <div className="space-y-2 max-w-2xl">
          <p className="text-xs font-mono uppercase tracking-widest text-secondary">
            Creative Side
          </p>
          <h2 className="headline-font text-2xl sm:text-3xl md:text-4xl font-bold text-white tracking-tight">
            Beyond the <span className="text-secondary">Code</span>
          </h2>
          <p className="text-on-surface-variant text-sm sm:text-base">
            {beyondCodeData.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-5 items-stretch">
          {/* Public Creative Project: The Hidden Chapter */}
          <div className="lg:col-span-7 rounded-2xl bg-white/[0.03] border border-purple-400/20 p-5 sm:p-6 flex flex-col justify-between gap-4">
            <div className="space-y-3">
              <span className="inline-flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-purple-500/15 border border-purple-400/30 text-purple-200">
                <Sparkles size={12} />
                Featured Story Project
              </span>

              <div className="space-y-1">
                <h3 className="headline-font text-xl sm:text-2xl font-bold text-white">
                  {featuredExperiment.title}
                </h3>
                <p className="text-purple-200/85 italic text-xs sm:text-sm">
                  &ldquo;{featuredExperiment.tagline}&rdquo;
                </p>
              </div>

              <p className="text-xs sm:text-sm text-on-surface-variant leading-relaxed">
                {featuredExperiment.description}
              </p>

              <div className="flex flex-wrap gap-1.5">
                {featuredExperiment.stack.map((tech) => (
                  <span
                    key={tech}
                    className="px-2.5 py-0.5 rounded-md bg-white/[0.04] border border-white/10 text-[11px] font-mono text-white/75"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 pt-3 border-t border-white/10">
              <a
                href={featuredExperiment.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-secondary text-white text-xs sm:text-sm font-semibold hover:brightness-110 transition-all"
              >
                Visit Experience <ArrowUpRight size={15} />
              </a>
              <a
                href={featuredExperiment.clientGithub}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-white/[0.04] border border-white/10 text-xs sm:text-sm text-white/85 hover:border-white/30 transition-colors"
              >
                <GithubIcon size={14} /> Client
              </a>
              <a
                href={featuredExperiment.serverGithub}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-white/[0.04] border border-white/10 text-xs sm:text-sm text-white/85 hover:border-white/30 transition-colors"
              >
                <GithubIcon size={14} /> Server
              </a>
            </div>
          </div>

          {/* Public Creative Interests */}
          <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4">
            {creativeFocus.map((item) => (
              <div
                key={item.title}
                className="rounded-2xl bg-white/[0.03] border border-white/10 p-5 space-y-2"
              >
                <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-secondary">
                  <Feather size={13} />
                  <span>{item.title}</span>
                </div>
                <p className="text-xs sm:text-sm text-on-surface-variant leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
