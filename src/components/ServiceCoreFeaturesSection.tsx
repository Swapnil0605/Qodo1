"use client";

import React, { useState } from "react";
import { ArrowRight } from "lucide-react";

export interface CoreFeatureCard {
  title: string;
  subLabel: string;
  description: string;
  tags: string[];
}

interface ServiceCoreFeaturesSectionProps {
  heading: string;
  intro: string;
  features: CoreFeatureCard[];
}

export function ServiceCoreFeaturesSection({
  heading,
  intro,
  features,
}: ServiceCoreFeaturesSectionProps) {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  return (
    <section className="py-14 lg:py-20 bg-white border-b border-slate-100">
      <div className="w-full px-6 sm:px-12 lg:px-24 space-y-10">
        {/* Section Heading matching clean wide editorial layout */}
        <div className="max-w-3xl space-y-3">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#0B6EFD]">
            Core Features
          </p>
          <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-extrabold text-[#0F172A] leading-[1.12] tracking-tight">
            {heading}
          </h2>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-2xl">
            {intro}
          </p>
        </div>

        {/* Stacked Horizontal Cards: collapsed by default, expanded with full details on hover */}
        <div data-gsap-skip="true" className="space-y-3.5">
          {features.map((feat, idx) => {
            const isActive = hoveredIndex === idx;
            const numLabel = `/0${idx + 1}`;

            return (
              <div
                key={feat.title}
                onMouseEnter={() => setHoveredIndex(idx)}
                onMouseLeave={() => setHoveredIndex(null)}
                onClick={() =>
                  setHoveredIndex((prev) => (prev === idx ? null : idx))
                }
                role="button"
                tabIndex={0}
                aria-expanded={isActive}
                onFocus={() => setHoveredIndex(idx)}
                onBlur={() => setHoveredIndex(null)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setHoveredIndex((prev) => (prev === idx ? null : idx));
                  }
                }}
                className={`rounded-2xl bg-white px-6 sm:px-8 transition-all duration-300 cursor-pointer outline-none ${
                  isActive
                    ? "border-[1.5px] border-[#0B6EFD] py-6 sm:py-7 shadow-[0_16px_40px_rgba(11,110,253,0.10)]"
                    : "border border-slate-200/90 py-5 sm:py-6 hover:border-blue-200 shadow-[0_2px_10px_rgba(15,23,42,0.02)]"
                }`}
              >
                {/* Top Summary Row (always visible) */}
                <div className="flex items-center justify-between gap-4">
                  <div className="flex items-center gap-4 sm:gap-6 min-w-0">
                    <span
                      className={`text-sm sm:text-base font-bold tracking-wider shrink-0 transition-colors duration-200 ${
                        isActive ? "text-[#0B6EFD]" : "text-slate-400"
                      }`}
                    >
                      {numLabel}
                    </span>
                    <h3
                      className={`text-base sm:text-xl font-extrabold tracking-tight transition-colors duration-200 ${
                        isActive ? "text-[#0B6EFD]" : "text-[#0F172A]"
                      }`}
                    >
                      {feat.title}
                    </h3>
                  </div>

                  <span
                    className={`shrink-0 transition-all duration-300 ${
                      isActive
                        ? "text-[#0B6EFD] rotate-90"
                        : "text-slate-400 rotate-0"
                    }`}
                  >
                    <ArrowRight className="w-5 h-5" />
                  </span>
                </div>

                {/* Expanded Detail Content (shown smoothly on hover/focus/tap) */}
                <div
                  className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out ${
                    isActive
                      ? "grid-rows-[1fr] opacity-100"
                      : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <div className="overflow-hidden">
                    <div className="mt-5 pt-5 border-t border-blue-100/90 space-y-4">
                      <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#0B6EFD]">
                        {feat.subLabel}
                      </p>

                      <p className="text-sm sm:text-base text-slate-700 leading-relaxed max-w-3xl">
                        {feat.description}
                      </p>

                      <div className="flex flex-wrap gap-2.5 pt-1">
                        {feat.tags.map((tag) => (
                          <span
                            key={tag}
                            className="inline-flex items-center px-3.5 py-1.5 rounded-lg border border-slate-200/90 bg-[#F5F9FF]/70 hover:bg-[#FBBF24] hover:border-[#FBBF24] hover:text-slate-950 text-xs sm:text-[13px] font-medium text-slate-700 transition-colors duration-200"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
