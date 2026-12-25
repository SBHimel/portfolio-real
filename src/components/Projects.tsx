import { ArrowUpRight, Eye } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { GithubIcon } from "./Icons";
import { projectsData } from "@/data/projects";

const featuredProjects = projectsData.filter((project) => project.featured).slice(0, 3);

export default function Projects() {
  return (
    <section
      id="projects"
      className="py-10 md:py-16 scroll-mt-20 border-t border-white/5"
    >
      <div className="space-y-6 md:space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="space-y-2 max-w-2xl">
            <p className="text-xs font-mono uppercase tracking-widest text-secondary">
              Selected Work
            </p>
            <h2 className="headline-font text-2xl sm:text-3xl md:text-4xl font-bold text-white tracking-tight">
              Featured <span className="text-secondary">Projects</span>
            </h2>
            <p className="text-on-surface-variant text-sm sm:text-base">
              Full-stack web applications and backend REST APIs verified across
              my GitHub repositories and live deployments.
            </p>
          </div>

          <Link
            href="/projects"
            className="inline-flex items-center justify-center px-5 py-2.5 rounded-xl bg-white/[0.04] border border-white/15 text-xs sm:text-sm font-semibold text-white hover:border-secondary/50 hover:text-secondary hover:-translate-y-0.5 transition-all duration-200 motion-reduce:transform-none shrink-0 self-start sm:self-auto"
          >
            View All ({projectsData.length})
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {featuredProjects.map((project, index) => {
            const primaryRepo = project.clientGithub || project.serverGithub;
            return (
              <article
                key={project.slug}
                className="group rounded-2xl bg-white/[0.03] border border-white/10 overflow-hidden flex flex-col hover:border-secondary/40 hover:-translate-y-1 transition-all duration-200 motion-reduce:transform-none"
              >
                <div className="relative aspect-[16/9] w-full overflow-hidden bg-surface-container-low border-b border-white/10">
                  <Image
                    src={project.image}
                    alt={`${project.title} preview`}
                    fill
                    className="object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                  <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2">
                    <span className="px-2.5 py-0.5 rounded-full bg-background/85 backdrop-blur-md border border-white/15 text-[10px] font-mono text-white/90">
                      {project.status}
                    </span>
                    <span className="px-2 py-0.5 rounded-full bg-background/85 backdrop-blur-md border border-white/10 text-[10px] font-mono text-secondary">
                      {(index + 1).toString().padStart(2, "0")}
                    </span>
                  </div>
                </div>

                <div className="p-4 sm:p-5 flex flex-col flex-1 justify-between gap-4">
                  <div className="space-y-2">
                    <div>
                      <p className="text-[11px] font-mono text-white/50 truncate">
                        {project.category}
                      </p>
                      <h3 className="headline-font text-lg sm:text-xl font-bold text-white mt-0.5 group-hover:text-secondary transition-colors">
                        {project.title}
                      </h3>
                    </div>

                    <p className="text-xs sm:text-sm text-on-surface-variant leading-relaxed line-clamp-3">
                      {project.shortDescription}
                    </p>

                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {project.technologies.slice(0, 4).map((tech) => (
                        <span
                          key={tech}
                          className="px-2 py-0.5 rounded-md bg-white/[0.04] border border-white/10 text-[11px] font-mono text-white/75"
                        >
                          {tech}
                        </span>
                      ))}
                      {project.technologies.length > 4 && (
                        <span className="px-2 py-0.5 rounded-md bg-white/[0.04] border border-white/10 text-[11px] font-mono text-white/55">
                          +{project.technologies.length - 4}
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-2 pt-3 border-t border-white/10">
                    <Link
                      href={`/projects/${project.slug}`}
                      className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-white/[0.06] border border-white/15 text-xs font-semibold text-white hover:border-secondary/50 hover:text-secondary hover:-translate-y-0.5 transition-all duration-200 motion-reduce:transform-none"
                    >
                      <Eye size={14} />
                      Details
                    </Link>

                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 px-3 py-2 rounded-lg bg-secondary text-white text-xs font-semibold hover:brightness-110 hover:-translate-y-0.5 transition-all duration-200 motion-reduce:transform-none"
                    >
                      {project.status === "Backend & Database"
                        ? "Live API"
                        : "Live"}
                      <ArrowUpRight size={14} />
                    </a>

                    {primaryRepo && (
                      <a
                        href={primaryRepo}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${project.title} GitHub repository`}
                        className="inline-flex items-center gap-1 px-2.5 py-2 rounded-lg bg-white/[0.03] border border-white/10 text-xs text-white/80 hover:border-white/30 transition-colors ml-auto"
                      >
                        <GithubIcon size={14} />
                        Code
                      </a>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
