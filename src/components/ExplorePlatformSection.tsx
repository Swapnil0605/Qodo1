"use client";

import React, { useRef, useState } from "react";
import Link from "next/link";
import { Play, PlayCircle, ArrowRight } from "lucide-react";

export function ExplorePlatformSection() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);

  const handleStartPlay = () => {
    const vid = videoRef.current;
    if (!vid) return;
    vid.play();
    setIsPlaying(true);
  };

  return (
    <section
      id="explore-platform"
      className="relative overflow-hidden bg-white py-12 lg:py-16 border-t border-slate-100"
    >
      {/* Subtle Ambient Lavender & Warm Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[860px] h-[420px] rounded-full opacity-45 blur-3xl"
          style={{
            background:
              "radial-gradient(circle, rgba(191, 219, 254, 0.75) 0%, rgba(254, 243, 199, 0.35) 55%, rgba(255, 255, 255, 0) 75%)",
          }}
        />
      </div>

      <div className="relative z-10 w-full px-6 sm:px-12 lg:px-24 space-y-8">
        {/* Clean Minimal Header */}
        <div className="max-w-2xl mx-auto text-center space-y-3">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#EBF3FF] border border-[#D6E6FF] text-[#0B6EFD] text-xs sm:text-sm font-semibold">
            <PlayCircle className="w-4 h-4 shrink-0" />
            <span>Explore the Qodo Platform</span>
          </div>

          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0F172A] tracking-tight">
            See Qodo in{" "}
            <span className="relative inline-block text-[#0B6EFD] pb-2">
              Action
              <svg
                aria-hidden="true"
                viewBox="0 0 180 14"
                preserveAspectRatio="none"
                className="absolute left-0 bottom-0 w-full h-2.5"
              >
                <path d="M2,10 Q90,1 178,8 Q90,10 2,13 Z" fill="#FBBF24" />
              </svg>
            </span>
          </h2>

          <p className="text-base text-slate-600">
            Watch how Qodo brings admissions, attendance, fees, and parent communication into one simple workspace.
          </p>
        </div>

        {/* Sleek Framed Demo Video Player */}
        <div className="max-w-5xl mx-auto">
          <div className="rounded-3xl border border-blue-200/80 bg-slate-950 shadow-[0_24px_64px_rgba(11,110,253,0.14)] overflow-hidden">
            {/* Minimal Window Bar */}
            <div className="px-5 py-3 bg-[#091834] border-b border-white/10 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-rose-400/90" />
                <span className="w-2.5 h-2.5 rounded-full bg-amber-400/90" />
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-400/90" />
                <span className="ml-2 text-xs font-medium text-slate-300">
                  Qodo Platform Demo
                </span>
              </div>
              <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-[#0B6EFD]/30 text-blue-200 border border-blue-400/30">
                Walkthrough
              </span>
            </div>

            {/* Video Canvas */}
            <div className="relative aspect-video bg-slate-950">
              <video
                ref={videoRef}
                src="/media/videos/qodo-overview.mp4"
                poster="/media/images/hero-bg.webp"
                controls={isPlaying}
                playsInline
                onPlay={() => setIsPlaying(true)}
                onPause={() => setIsPlaying(false)}
                className="w-full h-full object-cover"
              />

              {!isPlaying && (
                <button
                  type="button"
                  onClick={handleStartPlay}
                  aria-label="Play Qodo Platform Demo Video"
                  className="group absolute inset-0 flex flex-col items-center justify-center bg-slate-950/35 hover:bg-slate-950/25 transition-colors cursor-pointer"
                >
                  <span className="w-20 h-20 rounded-full bg-[#0B6EFD] group-hover:bg-[#0856CC] group-hover:scale-110 text-white flex items-center justify-center shadow-[0_14px_36px_rgba(11,110,253,0.45)] transition-all duration-300">
                    <Play className="w-8 h-8 fill-current ml-1" />
                  </span>
                  <span className="mt-4 px-4 py-1.5 rounded-full bg-white/95 text-slate-900 text-xs sm:text-sm font-semibold shadow-sm">
                    Watch Platform Demo
                  </span>
                </button>
              )}
            </div>
          </div>

          {/* Clean Bottom CTAs */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#0B6EFD] hover:bg-[#0856CC] text-white text-sm font-semibold shadow-[0_10px_24px_rgba(11,110,253,0.22)] transition-all"
            >
              <span>Book a Live Demo</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/services"
              className="inline-flex items-center justify-center px-7 py-3.5 rounded-full border border-slate-300 hover:border-[#0B6EFD] text-slate-800 hover:text-[#0B6EFD] text-sm font-semibold transition-colors"
            >
              Explore Services
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
