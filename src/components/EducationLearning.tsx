import fs from "node:fs";
import path from "node:path";
import {
  Award,
  BookOpen,
  Calendar,
  CheckCircle2,
  Clock3,
  Compass,
  ExternalLink,
  GraduationCap,
  MapPin,
} from "lucide-react";
import { achievementsData, educationData } from "@/data/education";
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

export default function EducationLearning() {
  const progressPercent = Math.round(
    (educationData.currentSemesterNumber / educationData.totalSemesters) * 100
  );
  const { level1, level1Certificate, level2 } = learningJourneyData;
  const availableCertImage = resolveCertificateImage(
    level1Certificate.certificateImage
  );

  // Exclude the duplicated Level 1 certificate card since it is displayed directly with its preview beside Level 1
  const supportingAchievements = achievementsData.filter(
    (item) => !item.title.includes("WEB13") && !item.issuer.includes("WEB13-3963")
  );

  return (
    <section
      id="education"
      className="py-10 md:py-16 scroll-mt-20 border-t border-white/5"
    >
      <div className="space-y-6 md:space-y-8">
        <div className="space-y-2 max-w-2xl">
          <p className="text-xs font-mono uppercase tracking-widest text-secondary">
            Academics &amp; Training
          </p>
          <h2 className="headline-font text-2xl sm:text-3xl md:text-4xl font-bold text-white tracking-tight">
            Education &amp; <span className="text-secondary">Learning Journey</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
          {/* Education Card */}
          <div className="lg:col-span-6 rounded-2xl sm:rounded-3xl bg-white/[0.03] border border-white/10 p-5 sm:p-6 space-y-5">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div className="w-10 h-10 rounded-xl bg-secondary/10 border border-secondary/25 flex items-center justify-center text-secondary">
                <GraduationCap size={20} />
              </div>
              <span className="px-3 py-1 rounded-full bg-secondary/10 border border-secondary/25 text-secondary text-[11px] font-mono uppercase tracking-wider">
                {educationData.statusLabel}
              </span>
            </div>

            <div className="space-y-1.5">
              <h3 className="headline-font text-xl sm:text-2xl font-bold text-white">
                {educationData.degree}
              </h3>
              <p className="text-secondary font-semibold text-sm sm:text-base">
                {educationData.department}
              </p>
              <p className="text-xs sm:text-sm text-on-surface-variant leading-relaxed">
                {educationData.description}
              </p>
            </div>

            <div className="flex flex-wrap gap-x-4 gap-y-2 text-xs text-white/75">
              <span className="inline-flex items-center gap-1.5">
                <MapPin size={14} className="text-secondary shrink-0" />
                {educationData.currentInstitute}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Calendar size={14} className="text-secondary shrink-0" />
                Expected Completion: {educationData.expectedCompletion}
              </span>
            </div>

            {/* Academic Timeline */}
            <div className="relative border-l border-white/15 pl-5 space-y-4 ml-1.5">
              {educationData.milestones.map((milestone) => (
                <div key={milestone.institute} className="relative">
                  <span
                    className={`absolute -left-[25px] top-1.5 w-2.5 h-2.5 rounded-full border-2 ${
                      milestone.isCurrent
                        ? "bg-secondary border-background ring-4 ring-secondary/20"
                        : "bg-white/30 border-background"
                    }`}
                  />
                  <h4 className="text-sm sm:text-base font-semibold text-white">
                    {milestone.institute}
                  </h4>
                  {"period" in milestone && milestone.period && (
                    <p className="text-[11px] font-mono text-white/60 mt-0.5">
                      {milestone.period}
                    </p>
                  )}
                  <p
                    className={`text-xs sm:text-sm mt-0.5 flex items-center gap-1.5 ${
                      milestone.isCurrent
                        ? "text-secondary font-medium"
                        : "text-white/55"
                    }`}
                  >
                    <BookOpen size={12} className="shrink-0" />
                    {milestone.detail}
                  </p>
                  <p className="text-xs text-on-surface-variant mt-1 leading-relaxed">
                    {milestone.note}
                  </p>
                </div>
              ))}
            </div>

            {/* Semester Progress */}
            <div className="pt-1 space-y-1.5">
              <div className="flex justify-between items-center text-[11px] font-mono">
                <span className="text-white/50 uppercase tracking-wider">
                  Semester Progress
                </span>
                <span className="text-secondary">
                  {educationData.currentSemesterNumber} /{" "}
                  {educationData.totalSemesters} ({progressPercent}%)
                </span>
              </div>
              <div className="w-full h-1.5 bg-white/[0.06] rounded-full overflow-hidden">
                <div
                  style={{ width: `${progressPercent}%` }}
                  className="h-full bg-secondary rounded-full"
                />
              </div>
            </div>

            {/* Verified Supporting Achievements */}
            <div className="pt-3 border-t border-white/10 grid grid-cols-1 sm:grid-cols-2 gap-3">
              {supportingAchievements.map((achievement) => (
                <div
                  key={achievement.title}
                  className="rounded-xl bg-background/50 border border-white/10 p-3.5 space-y-1"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-white">
                      <Award size={14} className="text-secondary shrink-0" />
                      {achievement.title}
                    </span>
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-white/5 border border-white/10 text-secondary shrink-0">
                      {achievement.badge}
                    </span>
                  </div>
                  <p className="text-[11px] text-on-surface-variant leading-relaxed">
                    {achievement.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Learning Journey: Level 1 Certificate + Level 2 Directions */}
          <div
            id="learning-journey"
            className="lg:col-span-6 scroll-mt-20 space-y-4"
          >
            {/* Level 1 + Certificate */}
            <div className="rounded-2xl sm:rounded-3xl bg-white/[0.03] border border-white/10 p-5 sm:p-6 space-y-4">
              <div className="flex flex-wrap items-start justify-between gap-2">
                <div>
                  <p className="text-[11px] font-mono uppercase tracking-wider text-white/55">
                    {level1.subtitle}
                  </p>
                  <h3 className="headline-font text-lg sm:text-xl font-bold text-white mt-0.5">
                    {level1.title}
                  </h3>
                </div>
                <span className="inline-flex items-center gap-1 text-[11px] font-mono px-2.5 py-1 rounded-full border bg-emerald-500/10 border-emerald-500/30 text-emerald-300 shrink-0">
                  <CheckCircle2 size={12} />
                  {level1.status}
                </span>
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

            {/* Level 2 */}
            <div className="rounded-2xl sm:rounded-3xl bg-white/[0.03] border border-secondary/25 p-5 sm:p-6 space-y-4">
              <div className="flex flex-wrap items-start justify-between gap-2">
                <div>
                  <p className="text-[11px] font-mono uppercase tracking-wider text-white/55">
                    {level2.subtitle}
                  </p>
                  <h3 className="headline-font text-lg sm:text-xl font-bold text-white mt-0.5">
                    {level2.title}
                  </h3>
                </div>
                <span className="inline-flex items-center gap-1 text-[11px] font-mono px-2.5 py-1 rounded-full border bg-secondary/10 border-secondary/30 text-secondary shrink-0">
                  <Clock3 size={12} />
                  {level2.status}
                </span>
              </div>

              <p className="text-xs sm:text-sm text-on-surface-variant leading-relaxed">
                {level2.summary}
              </p>

              <div className="space-y-2">
                <p className="text-[11px] font-mono uppercase tracking-wider text-white/55 flex items-center gap-1.5">
                  <Compass size={13} className="text-secondary" />
                  Current Learning Directions
                </p>
                <div className="flex flex-wrap gap-2">
                  {level2.directions.map((direction) => (
                    <span
                      key={direction}
                      className="inline-flex items-center gap-1.5 rounded-xl bg-background/50 border border-white/10 px-3 py-1.5 text-xs text-white/85"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-secondary shrink-0" />
                      {direction}
                    </span>
                  ))}
                </div>
              </div>

              <div className="pt-2 border-t border-white/10 flex flex-wrap items-center justify-between gap-2">
                <span className="text-[11px] text-white/55">
                  Distinct from completed skills
                </span>
                <a
                  href={level2.curriculumUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-mono text-secondary hover:underline"
                >
                  Curriculum <ExternalLink size={12} />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
