import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import {
  AlertTriangle,
  ArrowLeft,
  ArrowUpRight,
  CheckCircle2,
  Database,
  Layers,
  Rocket,
  UserCheck,
} from "lucide-react";
import { projectsData, type ChallengeSolution } from "@/data/projects";
import { GithubIcon } from "@/components/Icons";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import GlowBackground from "@/components/GlowBackground";

export function generateStaticParams() {
  return projectsData.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = projectsData.find((p) => p.slug === slug);
  if (!project) {
    return { title: "Project Not Found | S.B. Himel" };
  }
  return {
    title: `${project.title} — ${project.category} | S.B. Himel`,
    description: project.shortDescription,
  };
}

function isStructuredChallenges(
  items: ChallengeSolution[] | string[]
): items is ChallengeSolution[] {
  return (
    Array.isArray(items) &&
    items.length > 0 &&
    typeof items[0] === "object" &&
    "challenge" in items[0]
  );
}

export default async function ProjectDetails({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = projectsData.find((p) => p.slug === slug);

  if (!project) {
    notFound();
  }

  const relatedProjects = projectsData
    .filter((p) => p.slug !== project.slug)
    .slice(0, 3);

  return (
    <div className="min-h-screen flex flex-col relative bg-background">
      <GlowBackground />
      <Navbar />

      <main className="flex-1 relative z-10 pt-28 pb-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto space-y-14">
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 text-white/65 hover:text-secondary transition-colors font-mono text-xs sm:text-sm uppercase tracking-wider"
          >
            <ArrowLeft size={15} /> Back to All Projects
          </Link>

          {/* Hero */}
          <div className="space-y-6">
            <div className="space-y-3">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="px-3.5 py-1 rounded-full bg-secondary/15 border border-secondary/30 text-secondary text-xs font-mono uppercase tracking-wider">
                  {project.category}
                </span>
                <span className="px-3 py-1 rounded-full bg-white/[0.04] border border-white/10 text-white/75 text-xs font-mono">
                  {project.status}
                </span>
                {project.role && (
                  <span className="px-3 py-1 rounded-full bg-purple-500/15 border border-purple-400/30 text-purple-200 text-xs font-mono">
                    Role: {project.role}
                  </span>
                )}
              </div>
              <h1 className="headline-font text-3xl sm:text-5xl font-bold text-white tracking-tight">
                {project.title}
              </h1>
              <p className="text-on-surface-variant text-base sm:text-xl leading-relaxed">
                {project.shortDescription}
              </p>
            </div>

            <div className="relative aspect-video w-full overflow-hidden rounded-3xl border border-white/15 bg-surface-container-low">
              <Image
                src={project.image}
                alt={`${project.title} preview`}
                fill
                priority
                className="object-cover"
                sizes="(max-width: 896px) 100vw, 896px"
              />
            </div>
          </div>

          {/* Live & Repository Links */}
          <section className="rounded-3xl bg-white/[0.03] border border-white/10 p-6 space-y-4">
            <h2 className="headline-font text-xl font-bold text-white">
              Links &amp; Repositories
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between px-5 py-4 rounded-2xl bg-secondary text-white font-semibold hover:brightness-110 transition-all"
              >
                <span>
                  {project.status === "Backend & Database"
                    ? "Live API Endpoint"
                    : "Live Demo"}
                </span>
                <ArrowUpRight size={18} />
              </a>

              {project.clientGithub && (
                <a
                  href={project.clientGithub}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between px-5 py-4 rounded-2xl bg-white/[0.04] border border-white/15 text-white hover:border-secondary/50 transition-colors"
                >
                  <span className="font-medium">Client Repository</span>
                  <GithubIcon size={18} />
                </a>
              )}

              {project.serverGithub && (
                <a
                  href={project.serverGithub}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between px-5 py-4 rounded-2xl bg-white/[0.04] border border-white/15 text-white hover:border-secondary/50 transition-colors"
                >
                  <span className="font-medium">Server Repository</span>
                  <GithubIcon size={18} />
                </a>
              )}

              {project.companionRepo && (
                <a
                  href={project.companionRepo.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between px-5 py-4 rounded-2xl bg-white/[0.04] border border-white/15 text-white hover:border-secondary/50 transition-colors"
                >
                  <span className="font-medium">
                    {project.companionRepo.label}
                  </span>
                  <Database size={18} />
                </a>
              )}
            </div>
          </section>

          {/* Overview & Actual Contribution */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
            <section className="md:col-span-7 space-y-4">
              <div className="space-y-2">
                <h2 className="headline-font text-2xl font-bold text-white">
                  Overview
                </h2>
                <p className="text-on-surface-variant text-base leading-relaxed">
                  {project.fullDescription}
                </p>
              </div>

              {project.purpose && (
                <div className="space-y-1.5 pt-2">
                  <h3 className="headline-font text-lg font-bold text-white">
                    Purpose &amp; Concept
                  </h3>
                  <p className="text-on-surface-variant text-sm sm:text-base leading-relaxed">
                    {project.purpose}
                  </p>
                </div>
              )}
            </section>

            <section className="md:col-span-5 rounded-2xl bg-white/[0.03] border border-white/10 p-5 space-y-4">
              <div className="space-y-2">
                <h2 className="headline-font text-lg font-bold text-white flex items-center gap-2">
                  <UserCheck size={18} className="text-secondary" />
                  {project.role ? `My Role: ${project.role}` : "My Contribution"}
                </h2>
                <p className="text-sm text-on-surface-variant leading-relaxed">
                  {project.myContribution}
                </p>
              </div>

              {project.developmentApproach && (
                <div className="space-y-1.5 pt-3 border-t border-white/10">
                  <h3 className="headline-font text-sm font-bold text-white">
                    Development Approach
                  </h3>
                  <p className="text-xs sm:text-sm text-on-surface-variant leading-relaxed">
                    {project.developmentApproach}
                  </p>
                </div>
              )}
            </section>
          </div>

          {/* Technology Stack */}
          <section className="space-y-4">
            <h2 className="headline-font text-2xl font-bold text-white flex items-center gap-2.5">
              <Layers size={22} className="text-secondary" />
              Technology Stack
            </h2>
            <div className="flex flex-wrap gap-2.5">
              {project.technologies.map((tech) => (
                <span
                  key={tech}
                  className="px-4 py-2 bg-white/[0.04] border border-white/10 rounded-xl text-xs sm:text-sm font-mono text-white/85"
                >
                  {tech}
                </span>
              ))}
            </div>
          </section>

          {/* Key Features */}
          <section className="space-y-4">
            <h2 className="headline-font text-2xl font-bold text-white">
              Main Features
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {project.keyFeatures.map((feature) => (
                <div
                  key={feature}
                  className="flex items-start gap-3 p-4 rounded-2xl bg-white/[0.03] border border-white/10"
                >
                  <CheckCircle2
                    size={18}
                    className="text-emerald-400 shrink-0 mt-0.5"
                  />
                  <p className="text-sm text-white/85 leading-relaxed">
                    {feature}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* Challenges & Solutions */}
          <section className="space-y-4 rounded-3xl bg-amber-500/[0.04] border border-amber-500/20 p-6 sm:p-8">
            <h2 className="headline-font text-2xl font-bold text-white flex items-center gap-2.5">
              <AlertTriangle size={22} className="text-amber-400" />
              Challenges &amp; Solutions
            </h2>
            {isStructuredChallenges(project.challenges) ? (
              <div className="space-y-4">
                {project.challenges.map((item) => (
                  <div
                    key={item.challenge}
                    className="rounded-2xl bg-background/50 border border-white/10 p-4 space-y-1.5"
                  >
                    <p className="text-sm font-semibold text-amber-200">
                      Challenge: {item.challenge}
                    </p>
                    <p className="text-sm text-on-surface-variant leading-relaxed">
                      <span className="text-white/85 font-medium">
                        Solution:{" "}
                      </span>
                      {item.solution}
                    </p>
                  </div>
                ))}
              </div>
            ) : (
              <ul className="list-disc list-inside space-y-2 text-sm sm:text-base text-on-surface-variant">
                {project.challenges.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            )}
          </section>

          {/* Future Improvements */}
          <section className="space-y-4 rounded-3xl bg-purple-500/[0.04] border border-purple-400/20 p-6 sm:p-8">
            <h2 className="headline-font text-2xl font-bold text-white flex items-center gap-2.5">
              <Rocket size={22} className="text-purple-300" />
              Future Improvements
            </h2>
            <ul className="space-y-2.5 text-sm sm:text-base text-on-surface-variant">
              {project.futureImprovements.map((improvement) => (
                <li key={improvement} className="flex items-start gap-2.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-purple-300 mt-2 shrink-0" />
                  <span>{improvement}</span>
                </li>
              ))}
            </ul>
          </section>
        </div>

        {/* Related Projects */}
        <div className="max-w-7xl mx-auto mt-20 pt-14 border-t border-white/10">
          <h2 className="headline-font text-2xl sm:text-3xl font-bold text-white mb-8">
            More Projects
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {relatedProjects.map((rp) => (
              <Link
                key={rp.slug}
                href={`/projects/${rp.slug}`}
                className="group flex flex-col bg-white/[0.03] border border-white/10 rounded-3xl overflow-hidden hover:border-secondary/40 transition-colors"
              >
                <div className="relative aspect-video overflow-hidden bg-surface-container-low">
                  <Image
                    src={rp.image}
                    alt={`${rp.title} preview`}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                </div>
                <div className="p-4 space-y-1">
                  <h3 className="headline-font text-lg font-bold text-white group-hover:text-secondary transition-colors">
                    {rp.title}
                  </h3>
                  <p className="text-on-surface-variant text-sm line-clamp-2">
                    {rp.shortDescription}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
