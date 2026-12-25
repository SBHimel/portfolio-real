"use client";

import Image from "next/image";
import { profileData } from "@/data/profile";

export default function HeroVisual() {
  return (
    <div className="lg:col-span-5 flex items-center justify-center relative z-10 w-full">
      <div className="relative w-full max-w-[300px] sm:max-w-[340px]">
        <div className="relative aspect-[4/5] w-full overflow-hidden rounded-3xl border border-white/15 bg-surface-container-low shadow-2xl">
          <Image
            src={profileData.photo}
            alt={`${profileData.fullName} portrait`}
            fill
            priority
            className="object-cover object-top"
            sizes="(max-width: 768px) 300px, 340px"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background/85 via-transparent to-transparent pointer-events-none" />
          <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between gap-2 rounded-2xl bg-background/80 backdrop-blur-md border border-white/10 px-4 py-3">
            <div>
              <p className="text-xs font-mono uppercase tracking-wider text-secondary">
                Current Focus
              </p>
              <p className="text-sm font-medium text-white">
                Backend &amp; Full-Stack Apps
              </p>
            </div>
            <span className="text-xs font-mono px-2.5 py-1 rounded-full bg-white/5 border border-white/10 text-white/80 shrink-0">
              6th Sem CST
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
