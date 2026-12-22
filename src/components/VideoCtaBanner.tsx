import React from "react";

interface VideoCtaBannerProps {
  id?: string;
  headline: string;
  description: string;
  children: React.ReactNode;
}

export function VideoCtaBanner({
  id,
  headline,
  description,
  children,
}: VideoCtaBannerProps) {
  return (
    <section
      id={id}
      className="relative overflow-hidden min-h-[330px] sm:min-h-[360px] lg:min-h-[390px] flex items-center py-14 sm:py-16 lg:py-20 text-center text-white border-t border-slate-100"
    >
      {/* Full-Section Background Looping Video */}
      <video
        src="/media/videos/hero.webm"
        autoPlay
        loop
        muted
        playsInline
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 w-full h-full object-cover"
      />

      {/* Full-Section Translucent Deep-Blue Overlay matching Qodo Logo */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-br from-[#071A3D]/88 via-[#0A2F6E]/80 to-[#0B6EFD]/75"
      />

      <div className="relative z-10 w-full px-6 sm:px-12 lg:px-24">
        <div className="max-w-3xl mx-auto space-y-6">
          <h2 className="text-3xl sm:text-4xl lg:text-[44px] font-extrabold leading-[1.15] tracking-tight drop-shadow-sm">
            {headline}
          </h2>

          <p className="text-sm sm:text-base text-blue-100/95 max-w-xl mx-auto leading-relaxed">
            {description}
          </p>

          <div className="pt-1 flex flex-wrap items-center justify-center gap-4">
            {children}
          </div>
        </div>
      </div>
    </section>
  );
}
