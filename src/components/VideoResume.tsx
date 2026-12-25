import { Clock, ExternalLink, Film, PlayCircle } from "lucide-react";
import { profileData } from "@/data/profile";

function getEmbedSrc(url: string, type: string): string {
  if (type === "youtube") {
    const match = url.match(/(?:v=|youtu\.be\/)([A-Za-z0-9_-]{6,})/);
    if (match?.[1]) {
      return `https://www.youtube.com/embed/${match[1]}`;
    }
  }
  return url;
}

export default function VideoResume() {
  const { videoResume } = profileData;
  const hasVideo = videoResume.isReady && Boolean(videoResume.videoUrl.trim());

  return (
    <section
      id="video-resume"
      className="py-10 md:py-16 scroll-mt-20 border-t border-white/5"
    >
      <div className="space-y-6 md:space-y-8">
        <div className="space-y-2 max-w-2xl">
          <p className="text-xs font-mono uppercase tracking-widest text-secondary">
            Video Introduction
          </p>
          <h2 className="headline-font text-2xl sm:text-3xl md:text-4xl font-bold text-white tracking-tight">
            Get to Know <span className="text-secondary">Me</span>
          </h2>
          <p className="text-on-surface-variant text-sm sm:text-base">
            {videoResume.description}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-5 items-start">
          {/* Embedded Video Player */}
          <div className="lg:col-span-7 min-w-0 w-full rounded-2xl bg-white/[0.03] border border-white/10 p-3 sm:p-4 space-y-3">
            {hasVideo ? (
              <>
                {videoResume.embedType === "mp4" ? (
                  <video
                    controls
                    preload="metadata"
                    className="w-full aspect-video rounded-xl bg-black"
                    aria-label={videoResume.title}
                  >
                    <source src={videoResume.videoUrl} type="video/mp4" />
                    Your browser does not support HTML5 video playback.
                  </video>
                ) : (
                  <div className="relative w-full aspect-video overflow-hidden rounded-xl bg-black border border-white/10">
                    <iframe
                      src={getEmbedSrc(videoResume.videoUrl, videoResume.embedType)}
                      title={videoResume.title}
                      loading="lazy"
                      className="absolute inset-0 w-full h-full border-0"
                      allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share; fullscreen"
                      allowFullScreen
                    />
                  </div>
                )}

                <div className="flex flex-wrap items-center justify-between gap-2 px-1 text-xs">
                  <span className="inline-flex items-center gap-1.5 font-mono text-white/60">
                    <Clock size={13} className="text-secondary" />
                    Duration: {videoResume.durationLimit}
                  </span>
                  {videoResume.shareUrl && (
                    <a
                      href={videoResume.shareUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 font-mono text-white/75 hover:text-secondary transition-colors"
                    >
                      Watch on YouTube
                      <ExternalLink size={12} />
                    </a>
                  )}
                </div>
              </>
            ) : (
              <div className="w-full min-h-[200px] sm:min-h-[240px] rounded-xl bg-surface-container-low border border-dashed border-white/20 flex flex-col items-center justify-center text-center p-6 gap-3">
                <div className="w-12 h-12 rounded-xl bg-secondary/10 border border-secondary/30 flex items-center justify-center text-secondary">
                  <Film size={22} />
                </div>
                <div className="space-y-1.5 max-w-md">
                  <span className="inline-flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-white/5 border border-white/10 text-secondary">
                    <Clock size={11} />
                    Not Yet Recorded · {videoResume.durationLimit}
                  </span>
                  <h3 className="headline-font text-lg font-bold text-white">
                    Video Resume Section Ready
                  </h3>
                  <p className="text-xs text-on-surface-variant leading-relaxed">
                    Add your video link in{" "}
                    <code className="text-white/85 font-mono">
                      src/data/profile.ts
                    </code>{" "}
                    to enable the player.
                  </p>
                </div>
              </div>
            )}
          </div>

          {/* Structured Video Topics */}
          <div className="lg:col-span-5 min-w-0 w-full rounded-2xl bg-white/[0.03] border border-white/10 p-5 space-y-3">
            <div className="flex items-center justify-between gap-2 pb-2 border-b border-white/10">
              <h3 className="headline-font text-base font-bold text-white flex items-center gap-2">
                <PlayCircle size={16} className="text-secondary" />
                Video Topics Covered
              </h3>
              <span className="text-[11px] font-mono text-white/50">
                {videoResume.durationLimit}
              </span>
            </div>

            <div className="space-y-3">
              {videoResume.outline.map((item) => (
                <div key={item.topic} className="space-y-0.5">
                  <div className="flex items-center justify-between gap-2">
                    <p className="text-xs sm:text-sm font-semibold text-white">
                      {item.topic}
                    </p>
                    <span className="text-[10px] font-mono text-secondary shrink-0">
                      {item.timestamp}
                    </span>
                  </div>
                  <p className="text-xs text-on-surface-variant leading-snug">
                    {item.summary}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
