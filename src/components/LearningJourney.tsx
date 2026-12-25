import fs from "node:fs";
import path from "node:path";
import { CheckCircle2, Clock3, Compass, ExternalLink } from "lucide-react";
import { learningJourneyData } from "@/data/learning";
import CertificateViewer from "./CertificateViewer";

function resolveCertificateImage(configuredPath: string): string | null {
  const publicDir = path.join(process.cwd(), "public");
  const normalized = configuredPath.replace(/^\/+/, "");
  const exactFile = path.join(publicDir, normalized);
  if (fs.existsSync(exactFile) && fs.statSync(exactFile).isFile()) {
    return `/${normalized.replace(/\\/g, "/")}`;
  }

  const certDir = path.join(publicDir, "certificates");
  if (!fs.existsSync(certDir)) return null;

  const files = fs.readdirSync(certDir);
  const imageFile = files.find((file) =>
    /\.(png|jpe?g|webp|avif)$/i.test(file)
  );
  return imageFile ? `/certificates/${imageFile}` : null;
}

export default function LearningJourney() {
  const { level1, level1Certificate, level2 } = learningJourneyData;
  const availableCertImage = resolveCertificateImage(
    level1Certificate.certificateImage
  );

  return (
    <section
      id="learning-journey"
      className="py-16 md:py-24 scroll-mt-24 border-t border-white/5"
    >
      <div className="space-y-10">
        <div className="space-y-3 max-w-2xl">
          <p className="text-xs font-mono uppercase tracking-widest text-secondary">
            Programming Hero
          </p>
          <h2 className="headline-font text-3xl sm:text-4xl md:text-5xl font-bold text-white tracking-tight">
            Learning <span className="text-secondary">Journey</span>
          </h2>
          <p className="text-on-surface-variant text-base sm:text-lg">
            Completed full-stack foundations in Level 1 and ongoing backend,
            database, and system-building goals in Level 2.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">
          {/* Level 1 + Certificate */}
          <div className="rounded-3xl bg-white/[0.03] border border-white/10 p-6 sm:p-8 space-y-6">
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <span className="text-xs font-mono uppercase tracking-wider text-white/55">
                  {level1.subtitle}
                </span>
                <span className="inline-flex items-center gap-1.5 text-xs font-mono px-3 py-1 rounded-full border bg-emerald-500/10 border-emerald-500/30 text-emerald-300">
                  <CheckCircle2 size={14} />
                  {level1.status}
                </span>
              </div>

              <h3 className="headline-font text-2xl font-bold text-white">
                {level1.title}
              </h3>

              <p className="text-sm sm:text-base text-on-surface-variant leading-relaxed">
                {level1.summary}
              </p>

              <ul className="space-y-2">
                {level1.highlights.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-sm text-white/85"
                  >
                    <CheckCircle2
                      size={16}
                      className="text-emerald-400 shrink-0 mt-0.5"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <CertificateViewer
              imagePath={availableCertImage}
              title={level1Certificate.title}
              courseName={level1Certificate.courseName}
              batch={level1Certificate.batch}
              credentialId={level1Certificate.credentialId}
              coursePeriod={level1Certificate.coursePeriod}
              achievement={level1Certificate.achievement}
              averageScore={level1Certificate.averageScore}
            />
          </div>

          {/* Level 2 Broad Learning Directions */}
          <div className="rounded-3xl bg-white/[0.03] border border-secondary/25 p-6 sm:p-8 flex flex-col justify-between gap-6">
            <div className="space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <span className="text-xs font-mono uppercase tracking-wider text-white/55">
                  {level2.subtitle}
                </span>
                <span className="inline-flex items-center gap-1.5 text-xs font-mono px-3 py-1 rounded-full border bg-secondary/10 border-secondary/30 text-secondary">
                  <Clock3 size={14} />
                  {level2.status}
                </span>
              </div>

              <h3 className="headline-font text-2xl font-bold text-white">
                {level2.title}
              </h3>

              <p className="text-sm sm:text-base text-on-surface-variant leading-relaxed">
                {level2.summary}
              </p>

              <div className="space-y-3 pt-1">
                <p className="text-xs font-mono uppercase tracking-wider text-white/55 flex items-center gap-2">
                  <Compass size={14} className="text-secondary" />
                  Current Learning Directions
                </p>
                <ul className="space-y-2.5">
                  {level2.directions.map((direction) => (
                    <li
                      key={direction}
                      className="rounded-2xl bg-background/50 border border-white/10 px-4 py-3 text-sm text-white/85 flex items-center gap-3"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-secondary shrink-0" />
                      <span>{direction}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="rounded-2xl bg-background/60 border border-white/10 p-4 flex flex-wrap items-center justify-between gap-3">
              <p className="text-xs sm:text-sm text-white/65">
                Learning goals shown above are distinct from completed skills.
              </p>
              <a
                href={level2.curriculumUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-mono text-secondary hover:underline shrink-0"
              >
                Curriculum Reference <ExternalLink size={13} />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
