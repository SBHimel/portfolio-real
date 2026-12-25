"use client";

import { useEffect, useState } from "react";
import { Award, ExternalLink, Maximize2, X } from "lucide-react";

interface CertificateViewerProps {
  imagePath: string | null;
  title: string;
  courseName: string;
  batch: string;
  credentialId: string;
  coursePeriod: string;
  achievement: string;
  averageScore: string;
}

export default function CertificateViewer({
  imagePath,
  title,
  courseName,
  batch,
  credentialId,
  coursePeriod,
  achievement,
  averageScore,
}: CertificateViewerProps) {
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    if (!isModalOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsModalOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isModalOpen]);

  return (
    <>
      <div className="rounded-2xl bg-background/60 border border-white/10 p-4 sm:p-5 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 rounded-xl bg-secondary/10 border border-secondary/25 flex items-center justify-center text-secondary shrink-0">
              <Award size={19} />
            </div>
            <div className="space-y-1">
              <p className="text-sm font-semibold text-white">{title}</p>
              <p className="text-xs text-white/65">
                {courseName} · {batch} · {achievement}
              </p>
            </div>
          </div>

          <span className="text-[11px] font-mono px-2.5 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 shrink-0 self-start">
            ID: {credentialId}
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs font-mono text-white/70">
          <div className="rounded-xl bg-white/[0.03] border border-white/10 px-3 py-2">
            Period: {coursePeriod}
          </div>
          <div className="rounded-xl bg-white/[0.03] border border-white/10 px-3 py-2">
            Average Score: {averageScore}
          </div>
        </div>

        {imagePath ? (
          <div className="space-y-3">
            <button
              type="button"
              onClick={() => setIsModalOpen(true)}
              className="group relative block w-full overflow-hidden rounded-xl border border-white/15 bg-black/40 text-left focus:outline-none focus:border-secondary"
              aria-label="Preview full certificate"
            >
              {/* Native img handles arbitrary user-supplied certificate aspect ratios cleanly under static export */}
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={imagePath}
                alt={`${title} (${credentialId})`}
                className="w-full max-h-56 object-contain mx-auto transition-transform duration-300 group-hover:scale-[1.02]"
              />
            </button>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => setIsModalOpen(true)}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-secondary text-white text-xs font-semibold hover:brightness-110 transition-all"
              >
                <Maximize2 size={14} />
                View Full Certificate
              </button>
              <a
                href={imagePath}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white/[0.04] border border-white/10 text-xs text-white/80 hover:border-white/30 transition-colors"
              >
                Open Image <ExternalLink size={13} />
              </a>
            </div>
          </div>
        ) : (
          <p className="text-xs text-white/55 border-t border-white/10 pt-3">
            Place your certificate image inside{" "}
            <code className="text-white/80 font-mono">public/certificates/</code>{" "}
            (for example{" "}
            <code className="text-white/80 font-mono">
              ph-level1-excellence.png
            </code>
            ) to enable the preview and full-screen viewer automatically.
          </p>
        )}
      </div>

      {isModalOpen && imagePath && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={title}
          onClick={() => setIsModalOpen(false)}
          className="fixed inset-0 z-50 bg-black/85 backdrop-blur-sm p-4 sm:p-8 flex items-center justify-center"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-4xl rounded-2xl bg-background border border-white/15 p-4 sm:p-6 space-y-4 shadow-2xl"
          >
            <div className="flex items-center justify-between gap-4">
              <div>
                <h4 className="headline-font text-base sm:text-lg font-bold text-white">
                  {title}
                </h4>
                <p className="text-xs font-mono text-white/60">
                  {batch} · Credential ID: {credentialId} · {coursePeriod}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setIsModalOpen(false)}
                aria-label="Close certificate preview"
                className="p-2 rounded-lg bg-white/[0.05] border border-white/10 text-white hover:border-secondary/50"
              >
                <X size={18} />
              </button>
            </div>

            <div className="rounded-xl overflow-hidden bg-black/60 border border-white/10 max-h-[75vh] flex items-center justify-center">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={imagePath}
                alt={`${title} full view`}
                className="max-h-[72vh] w-auto object-contain"
              />
            </div>
          </div>
        </div>
      )}
    </>
  );
}
