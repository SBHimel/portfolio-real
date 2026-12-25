"use client";

import { useState } from "react";
import { ArrowUpRight, ChevronLeft, ChevronRight, Eye } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { projectsData } from "@/data/projects";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import GlowBackground from "@/components/GlowBackground";

const PROJECTS_PER_PAGE = 6;

export default function ProjectsPage() {
  const [currentPage, setCurrentPage] = useState(1);

  const totalPages = Math.ceil(projectsData.length / PROJECTS_PER_PAGE);
  const startIndex = (currentPage - 1) * PROJECTS_PER_PAGE;
  const currentProjects = projectsData.slice(
    startIndex,
    startIndex + PROJECTS_PER_PAGE
  );

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="min-h-screen flex flex-col relative bg-background">
      <GlowBackground />
      <Navbar />

      <main className="flex-1 relative z-10 pt-28 pb-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto space-y-12">
          <div className="space-y-3 max-w-2xl">
            <p className="text-xs font-mono uppercase tracking-widest text-secondary">
              Project Archive
            </p>
            <h1 className="headline-font text-4xl sm:text-5xl font-bold text-white tracking-tight">
              All <span className="text-secondary">Projects</span>
            </h1>
            <p className="text-on-surface-variant text-base sm:text-lg">
              Full-stack applications, backend PostgreSQL APIs, creative
              experiments, and foundational learning projects.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {currentProjects.map((project) => (
              <article
                key={project.slug}
                className="group flex flex-col bg-white/[0.03] border border-white/10 rounded-3xl overflow-hidden hover:border-secondary/35 transition-colors"
              >
                <div className="relative aspect-video overflow-hidden bg-surface-container-low border-b border-white/10">
                  <Image
                    src={project.image}
                    alt={`${project.title} preview`}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  />
                  <span className="absolute top-3 left-3 bg-background/85 backdrop-blur-md px-3 py-1 rounded-full border border-white/10 text-white/85 font-mono text-[11px]">
                    {project.status}
                  </span>
                </div>

                <div className="flex flex-col flex-1 gap-4 p-5">
                  <div className="space-y-1.5">
                    <p className="text-[11px] font-mono text-white/50">
                      {project.category}
                    </p>
                    <h2 className="headline-font text-xl font-bold text-white group-hover:text-secondary transition-colors">
                      {project.title}
                    </h2>
                    <p className="text-on-surface-variant text-sm line-clamp-2 leading-relaxed">
                      {project.shortDescription}
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-1.5 mt-auto">
                    {project.technologies.slice(0, 4).map((tech) => (
                      <span
                        key={tech}
                        className="px-2 py-0.5 bg-white/[0.04] border border-white/10 rounded-md text-[11px] font-mono text-white/70"
                      >
                        {tech}
                      </span>
                    ))}
                    {project.technologies.length > 4 && (
                      <span className="px-2 py-0.5 bg-white/[0.04] border border-white/10 rounded-md text-[11px] font-mono text-white/50">
                        +{project.technologies.length - 4}
                      </span>
                    )}
                  </div>

                  <div className="flex items-center justify-between pt-4 border-t border-white/10">
                    <Link
                      href={`/projects/${project.slug}`}
                      className="text-white hover:text-secondary text-sm font-semibold inline-flex items-center gap-1.5 transition-colors"
                    >
                      <Eye size={15} /> Details
                    </Link>
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-white/75 hover:text-secondary text-sm font-semibold inline-flex items-center gap-1 transition-colors"
                    >
                      {project.status === "Backend & Database" ? "Live API" : "Live"}
                      <ArrowUpRight size={15} />
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>

          {totalPages > 1 && (
            <div className="flex items-center justify-center gap-3 pt-4">
              <button
                type="button"
                onClick={() => handlePageChange(currentPage - 1)}
                disabled={currentPage === 1}
                aria-label="Previous page"
                className="p-2.5 rounded-full bg-white/[0.04] border border-white/10 text-white disabled:opacity-30 disabled:cursor-not-allowed hover:border-secondary/40 transition-colors"
              >
                <ChevronLeft size={18} />
              </button>

              <div className="flex items-center gap-2 font-mono text-sm">
                {Array.from({ length: totalPages }, (_, i) => i + 1).map(
                  (page) => (
                    <button
                      key={page}
                      type="button"
                      onClick={() => handlePageChange(page)}
                      aria-current={currentPage === page ? "page" : undefined}
                      className={`w-9 h-9 flex items-center justify-center rounded-full border transition-colors ${
                        currentPage === page
                          ? "bg-secondary/20 border-secondary text-secondary"
                          : "bg-white/[0.04] border-white/10 text-white/65 hover:text-white"
                      }`}
                    >
                      {page}
                    </button>
                  )
                )}
              </div>

              <button
                type="button"
                onClick={() => handlePageChange(currentPage + 1)}
                disabled={currentPage === totalPages}
                aria-label="Next page"
                className="p-2.5 rounded-full bg-white/[0.04] border border-white/10 text-white disabled:opacity-30 disabled:cursor-not-allowed hover:border-secondary/40 transition-colors"
              >
                <ChevronRight size={18} />
              </button>
            </div>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
}
