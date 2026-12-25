import { Award, BookOpen, Calendar, GraduationCap, MapPin } from "lucide-react";
import { achievementsData, educationData } from "@/data/education";

export default function Education() {
  const progressPercent = Math.round(
    (educationData.currentSemesterNumber / educationData.totalSemesters) * 100
  );

  return (
    <section id="education" className="py-16 md:py-24 scroll-mt-24 border-t border-white/5">
      <div className="space-y-12">
        <div className="space-y-3 max-w-2xl">
          <p className="text-xs font-mono uppercase tracking-widest text-secondary">
            Academic Background &amp; Milestones
          </p>
          <h2 className="headline-font text-3xl sm:text-4xl md:text-5xl font-bold text-white tracking-tight">
            Education &amp; <span className="text-secondary">Achievements</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Education Card */}
          <div className="lg:col-span-6 rounded-3xl bg-white/[0.03] border border-white/10 p-6 sm:p-8 space-y-6">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div className="w-12 h-12 rounded-2xl bg-secondary/10 border border-secondary/25 flex items-center justify-center text-secondary">
                <GraduationCap size={24} />
              </div>
              <span className="px-3.5 py-1 rounded-full bg-secondary/10 border border-secondary/25 text-secondary text-xs font-mono uppercase tracking-wider">
                {educationData.statusLabel}
              </span>
            </div>

            <div className="space-y-2">
              <h3 className="headline-font text-2xl sm:text-3xl font-bold text-white">
                {educationData.degree}
              </h3>
              <p className="text-secondary font-semibold text-base sm:text-lg">
                {educationData.department}
              </p>
              <p className="text-sm sm:text-base text-on-surface-variant leading-relaxed">
                {educationData.description}
              </p>
            </div>

            <div className="flex flex-wrap gap-4 text-xs sm:text-sm text-white/75 pt-1">
              <span className="inline-flex items-center gap-2">
                <MapPin size={15} className="text-secondary shrink-0" />
                {educationData.currentInstitute}
              </span>
              <span className="inline-flex items-center gap-2">
                <Calendar size={15} className="text-secondary shrink-0" />
                Expected Completion: {educationData.expectedCompletion}
              </span>
            </div>

            {/* Academic Timeline */}
            <div className="relative border-l border-white/15 pl-6 space-y-5 ml-2">
              {educationData.milestones.map((milestone) => (
                <div key={milestone.institute} className="relative">
                  <span
                    className={`absolute -left-[29px] top-1.5 w-2.5 h-2.5 rounded-full border-2 ${
                      milestone.isCurrent
                        ? "bg-secondary border-background ring-4 ring-secondary/20"
                        : "bg-white/30 border-background"
                    }`}
                  />
                  <h4 className="text-base font-semibold text-white">
                    {milestone.institute}
                  </h4>
                  {"period" in milestone && milestone.period && (
                    <p className="text-xs font-mono text-white/60 mt-0.5">
                      {milestone.period}
                    </p>
                  )}
                  <p
                    className={`text-xs sm:text-sm mt-1 flex items-center gap-1.5 ${
                      milestone.isCurrent ? "text-secondary font-medium" : "text-white/55"
                    }`}
                  >
                    <BookOpen size={13} className="shrink-0" />
                    {milestone.detail}
                  </p>
                  <p className="text-xs sm:text-sm text-on-surface-variant mt-1">
                    {milestone.note}
                  </p>
                </div>
              ))}
            </div>

            {/* Semester Progress */}
            <div className="pt-2 space-y-2">
              <div className="flex justify-between items-center text-xs font-mono">
                <span className="text-white/50 uppercase tracking-wider">
                  Semester Progress
                </span>
                <span className="text-secondary">
                  {educationData.currentSemesterNumber} / {educationData.totalSemesters} ({progressPercent}%)
                </span>
              </div>
              <div className="w-full h-2 bg-white/[0.06] rounded-full overflow-hidden">
                <div
                  style={{ width: `${progressPercent}%` }}
                  className="h-full bg-secondary rounded-full"
                />
              </div>
            </div>
          </div>

          {/* Verified Achievements */}
          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4">
            {achievementsData.map((achievement) => (
              <div
                key={achievement.title}
                className="rounded-2xl bg-white/[0.03] border border-white/10 p-5 sm:p-6 flex items-start gap-4 hover:border-secondary/30 transition-colors"
              >
                <div className="w-10 h-10 rounded-xl bg-secondary/10 border border-secondary/20 flex items-center justify-center text-secondary shrink-0">
                  <Award size={20} />
                </div>
                <div className="space-y-1.5 min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="headline-font text-base sm:text-lg font-bold text-white">
                      {achievement.title}
                    </h3>
                    <span className="text-[11px] font-mono px-2.5 py-0.5 rounded-full bg-white/5 border border-white/10 text-secondary">
                      {achievement.badge}
                    </span>
                  </div>
                  <p className="text-xs font-mono text-white/45">
                    {achievement.issuer}
                  </p>
                  <p className="text-xs sm:text-sm text-on-surface-variant leading-relaxed">
                    {achievement.detail}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
