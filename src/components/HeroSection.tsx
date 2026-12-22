"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { GraduationCap, ArrowRight } from "lucide-react";

const HERO_SLIDES = [
  {
    src: "/media/images/hero_image.png",
    alt: "Qodo Dashboard & Parent App Overview",
  },
  {
    src: "/media/images/hero2%20(3).png",
    alt: "Qodo Staff Directory & Role Onboarding",
  },
  {
    src: "/media/images/hero3%20(2).png",
    alt: "Qodo Admin Dashboard & Fee Analytics",
  },
  {
    src: "/media/images/hero4%20(3).png",
    alt: "Qodo Solution Configuration & Access Controls",
  },
];

export function HeroSection() {
  const [activeSlide, setActiveSlide] = useState(0);
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    if (isHovered) return;
    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 3500);
    return () => clearInterval(timer);
  }, [isHovered]);

  return (
    <section
      id="hero-section"
      className="relative lg:sticky lg:top-0 z-0 overflow-hidden min-h-screen flex items-center bg-white pt-24 pb-14 sm:pt-28 sm:pb-20 lg:pb-24"
    >
      {/* =====================================================================
          DECORATIVE CSS / SVG BACKGROUND (z-0, lightweight, no large bg image)
      ====================================================================== */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
      >
        {/* Ambient pastel sky-blue wash matching Qodo logo */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(circle at 92% 18%, rgba(191, 219, 254, 0.55) 0%, rgba(219, 234, 254, 0.30) 38%, rgba(255, 255, 255, 0) 68%), radial-gradient(circle at 8% 82%, rgba(219, 234, 254, 0.38) 0%, rgba(255, 255, 255, 0) 50%)",
          }}
        />

        {/* Soft bottom-left & bottom-right faded sky-blue + golden accent waves */}
        <svg
          viewBox="0 0 1440 260"
          preserveAspectRatio="none"
          className="absolute bottom-0 left-0 w-full h-32 sm:h-44 lg:h-52"
        >
          <defs>
            <linearGradient id="qodoLavenderWave" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#D7E7FF" stopOpacity="0.90" />
              <stop offset="48%" stopColor="#EBF3FF" stopOpacity="0.55" />
              <stop offset="100%" stopColor="#D7E7FF" stopOpacity="0.75" />
            </linearGradient>
            <linearGradient id="qodoLavenderWaveSoft" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#BFDBFE" stopOpacity="0.45" />
              <stop offset="55%" stopColor="#EBF3FF" stopOpacity="0.24" />
              <stop offset="100%" stopColor="#BFDBFE" stopOpacity="0.45" />
            </linearGradient>
            <linearGradient id="qodoAmberWave" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#FBBF24" stopOpacity="0.6" />
              <stop offset="100%" stopColor="#F59E0B" stopOpacity="0.92" />
            </linearGradient>
          </defs>

          {/* Back ultra-soft wave */}
          <path
            d="M0,115 C190,60 360,185 620,170 C890,155 1120,85 1440,125 L1440,260 L0,260 Z"
            fill="url(#qodoLavenderWaveSoft)"
          />
          {/* Front subtle faded wave */}
          <path
            d="M0,165 C210,115 390,210 690,205 C980,200 1210,145 1440,180 L1440,260 L0,260 Z"
            fill="url(#qodoLavenderWave)"
          />
          {/* Bottom-right warm yellow/gold accent wave */}
          <path
            d="M1070,260 C1205,215 1320,165 1440,140 L1440,260 Z"
            fill="url(#qodoAmberWave)"
          />
        </svg>
      </div>

      {/* =====================================================================
          MAIN HERO CONTENT (z-10)
      ====================================================================== */}
      <div className="relative z-10 w-full px-6 sm:px-12 lg:px-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-6 items-center">
          {/* LEFT COLUMN: Eyebrow Pill, Headline + Sunburst/Underline, Subtitle, CTAs */}
          <div className="lg:col-span-6 space-y-6">
            {/* Eyebrow Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#EBF3FF] border border-[#D6E6FF] text-[#0B6EFD] text-xs sm:text-sm font-semibold">
              <GraduationCap className="w-4 h-4 shrink-0" />
              <span>Education Management Platform</span>
            </div>

            {/* Headline with Golden Sparkles & Curved Underline */}
            <div className="relative inline-block max-w-full">
              {/* Top-right golden sunburst rays */}
              <svg
                aria-hidden="true"
                viewBox="0 0 48 48"
                className="hidden sm:block absolute -top-7 right-2 lg:-right-6 w-10 h-10 text-[#FBBF24]"
                fill="none"
              >
                <path
                  d="M10 30 L20 12"
                  stroke="currentColor"
                  strokeWidth="4"
                  strokeLinecap="round"
                />
                <path
                  d="M22 36 L38 22"
                  stroke="currentColor"
                  strokeWidth="4"
                  strokeLinecap="round"
                />
                <path
                  d="M26 42 L42 40"
                  stroke="currentColor"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                />
              </svg>

              <h1 className="text-[30px] sm:text-5xl lg:text-[54px] font-extrabold leading-[1.1] tracking-tight text-[#0F172A]">
                Manage. Connect.
                <br />
                <span className="relative inline-block text-[#0B6EFD] pb-3">
                  Grow Education.
                  {/* Curved golden swoosh underline */}
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 360 22"
                    preserveAspectRatio="none"
                    className="absolute left-0 bottom-0 w-full h-3 sm:h-3.5"
                  >
                    <path
                      d="M4,15 Q175,2 356,11 Q178,13 4,18 Z"
                      fill="#FBBF24"
                    />
                  </svg>
                </span>
              </h1>
            </div>

            {/* Subtitle */}
            <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-lg">
              A flexible platform with ready to use features and customised solutions for preschools, schools and colleges.
            </p>

            {/* Primary Hero CTA */}
            <div className="pt-2">
              <Link
                href="/services"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#0B6EFD] hover:bg-[#0856CC] text-white text-sm sm:text-base font-semibold shadow-[0_10px_28px_rgba(11,110,253,0.28)] transition-all"
              >
                <span>Explore Services</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          {/* RIGHT COLUMN: Decorative Sun + Blue Arch + 4-Slide Dots-Only Mockup Slider */}
          <div className="lg:col-span-6 relative flex flex-col items-center justify-center">
            <div
              onMouseEnter={() => setIsHovered(true)}
              onMouseLeave={() => setIsHovered(false)}
              className="relative w-full max-w-[680px] mx-auto pt-8 sm:pt-12"
            >
              {/* 3. Large light blue curved arch clipped cleanly at the laptop/mobile baseline */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-6 sm:-top-10 left-0 right-[-5%] bottom-[3.5%] overflow-hidden"
              >
                <div
                  className="absolute top-0 right-0 w-[84%] sm:w-[82%] h-full rounded-t-full"
                  style={{
                    background:
                      "linear-gradient(180deg, rgba(215, 231, 255, 0.92) 0%, rgba(235, 243, 255, 0.76) 72%, rgba(245, 249, 255, 0) 100%)",
                  }}
                />
              </div>

              {/* 2. Large soft yellow circular sun shape behind the upper-left of the laptop */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute left-[1%] sm:left-[2%] top-[5%] sm:top-[6%] w-[38%] sm:w-[37%] aspect-square rounded-full"
                style={{
                  background:
                    "linear-gradient(135deg, rgba(253, 224, 118, 0.92) 0%, rgba(252, 211, 77, 0.85) 65%, rgba(251, 191, 36, 0.72) 100%)",
                }}
              />

              {/* Subtle soft floor shadow under the devices */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-3 left-1/2 -translate-x-1/2 w-[88%] h-12 rounded-full blur-xl opacity-70"
                style={{
                  background:
                    "radial-gradient(ellipse at center, rgba(11, 110, 253, 0.28) 0%, rgba(11, 110, 253, 0) 75%)",
                }}
              />

              {/* Slider Stage (smooth crossfade across all 4 mockups) */}
              <div className="relative z-10 w-full">
                {HERO_SLIDES.map((slide, idx) => {
                  const isActive = idx === activeSlide;
                  return (
                    <img
                      key={slide.src}
                      src={slide.src}
                      alt={slide.alt}
                      className={`${
                        idx === 0 ? "relative" : "absolute inset-0"
                      } w-full h-full object-contain select-none transition-all duration-500 ease-out ${
                        isActive
                          ? "opacity-100 scale-100"
                          : "opacity-0 scale-[0.985] pointer-events-none"
                      }`}
                    />
                  );
                })}
              </div>
            </div>

            {/* Dots-Only Slider Indicators (no arrows) */}
            <div
              className="relative z-20 flex items-center justify-center gap-2.5 mt-5"
              role="tablist"
              aria-label="Hero product preview slides"
            >
              {HERO_SLIDES.map((slide, idx) => {
                const isActive = idx === activeSlide;
                return (
                  <button
                    key={slide.src}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    aria-label={`Show slide ${idx + 1}: ${slide.alt}`}
                    onClick={() => setActiveSlide(idx)}
                    className={`h-2.5 rounded-full transition-all duration-300 cursor-pointer ${
                      isActive
                        ? "w-7 bg-[#0B6EFD]"
                        : "w-2.5 bg-blue-200 hover:bg-blue-300"
                    }`}
                  />
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
