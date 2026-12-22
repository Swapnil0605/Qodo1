"use client";

import React, { useState } from "react";

export interface ChallengeCardItem {
  title: string;
  description: string;
  image: string;
}

interface ServiceChallengesSectionProps {
  headingTop: string;
  headingAccent: string;
  intro: string;
  problems: ChallengeCardItem[];
}

function ChallengeTrack({
  problems,
  hidden = false,
}: {
  problems: ChallengeCardItem[];
  hidden?: boolean;
}) {
  return (
    <div
      aria-hidden={hidden || undefined}
      className="flex shrink-0 items-stretch gap-5 sm:gap-6 pr-5 sm:pr-6"
    >
      {problems.map((prob) => (
        <article
          key={prob.title}
          className="w-[250px] sm:w-[275px] shrink-0 rounded-2xl bg-white overflow-hidden shadow-[0_14px_34px_rgba(7,26,61,0.16)] flex flex-col"
        >
          {/* Top Visual Area */}
          <div className="h-44 sm:h-48 w-full bg-[#F8FAFC] border-b border-slate-100 p-3 flex items-center justify-center">
            <img
              src={prob.image}
              alt={hidden ? "" : prob.title}
              className="w-full h-full object-contain"
            />
          </div>

          {/* Card Text Body */}
          <div className="p-5 space-y-2 flex-1 flex flex-col justify-start">
            <h3 className="text-base sm:text-[17px] font-extrabold text-[#0F172A] leading-snug">
              {prob.title}
            </h3>
            <p className="text-xs sm:text-[13px] text-slate-600 leading-relaxed">
              {prob.description}
            </p>
          </div>
        </article>
      ))}
    </div>
  );
}

export function ServiceChallengesSection({
  headingTop,
  headingAccent,
  intro,
  problems,
}: ServiceChallengesSectionProps) {
  const [paused, setPaused] = useState(false);

  return (
    <section className="py-14 lg:py-20 bg-[#F8FAFC] border-b border-slate-100 overflow-hidden">
      <div className="w-full pl-6 sm:pl-12 lg:pl-24 pr-6 sm:pr-12 lg:pr-0">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-10 items-center">
          {/* Left Column: Clean 2-Tone Heading + Narrative */}
          <div className="lg:col-span-5 space-y-4 lg:pr-4">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#0B6EFD]">
              The Challenge
            </p>

            <h2 className="text-3xl sm:text-4xl lg:text-[40px] font-extrabold leading-[1.14] tracking-tight">
              <span className="block text-[#0F172A]">{headingTop}</span>
              <span className="block text-[#0B6EFD]">{headingAccent}</span>
            </h2>

            <p className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-lg pt-1">
              {intro}
            </p>
          </div>

          {/* Right Column: Bold Blue Rounded Carousel Backdrop bleeding cleanly to right edge */}
          <div className="lg:col-span-7">
            <div
              data-gsap-skip="true"
              onClick={() => setPaused((prev) => !prev)}
              role="region"
              aria-label="Operational challenges carousel"
              className="challenges-marquee-wrapper relative bg-[#0B6EFD] rounded-3xl lg:rounded-r-none lg:rounded-l-[48px] py-8 sm:py-10 pl-4 sm:pl-8 overflow-hidden shadow-[0_20px_50px_rgba(11,110,253,0.18)] cursor-pointer"
            >
              {/* Soft right-edge atmospheric blend */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 right-0 z-10 w-10 sm:w-16 bg-gradient-to-l from-[#0B6EFD] to-transparent"
              />

              <div
                className="flex w-max animate-challenges-marquee"
                style={paused ? { animationPlayState: "paused" } : undefined}
              >
                <ChallengeTrack problems={problems} />
                <ChallengeTrack problems={problems} hidden />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
