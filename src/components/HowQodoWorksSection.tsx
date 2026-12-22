"use client";

import React, { useState, useEffect } from "react";
import { Workflow } from "lucide-react";

interface WorkStep {
  number: string;
  title: string;
  caption: string;
  image: string;
}

const STEPS: WorkStep[] = [
  {
    number: "01",
    title: "Understand institution requirements.",
    caption: "Assess your campus workflows, batches & goals.",
    image: "/media/images/Understand%20institution%20requirements.png",
  },
  {
    number: "02",
    title: "Configure the solution.",
    caption: "Tailor modules, fee slabs & role permissions.",
    image: "/media/images/Configure%20the%20solution.png",
  },
  {
    number: "03",
    title: "Onboard users.",
    caption: "Migrate data & activate admin, staff & parent portals.",
    image: "/media/images/Onboard%20users.png",
  },
  {
    number: "04",
    title: "Provide ongoing support.",
    caption: "Continuous training, updates & responsive assistance.",
    image: "/media/images/Provide%20ongoing%20support.png",
  },
];

const HEX_PATH =
  "M90 8 Q100 2 110 8 L184 50 Q194 56 194 68 L194 152 Q194 164 184 170 L110 212 Q100 218 90 212 L16 170 Q6 164 6 152 L6 68 Q6 56 16 50 Z";

export function HowQodoWorksSection() {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % STEPS.length);
    }, 3000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section
      id="how-qodo-works"
      className="relative overflow-hidden bg-[#F5F9FF] py-12 lg:py-16 border-t border-blue-100/80"
    >
      {/* Subtle Drifting Ambient Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-1/4 w-[420px] h-[420px] rounded-full opacity-45 blur-3xl animate-hex-float"
        style={{
          background:
            "radial-gradient(circle, rgba(191, 219, 254, 0.75) 0%, rgba(255, 255, 255, 0) 70%)",
        }}
      />

      <div className="relative z-10 w-full px-6 sm:px-12 lg:px-24 space-y-10">
        {/* Section Header */}
        <div className="max-w-2xl mx-auto text-center space-y-3">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#EBF3FF] border border-[#D6E6FF] text-[#0B6EFD] text-xs sm:text-sm font-semibold">
            <Workflow className="w-4 h-4 shrink-0" />
            <span>How Qodo Works</span>
          </div>

          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0F172A] tracking-tight">
            Smooth Launch in <span className="text-[#0B6EFD]">Four Simple Steps</span>
          </h2>

          <p className="text-base text-slate-600">
            From initial discovery to dedicated support, we guide every campus step by step.
          </p>
        </div>

        {/* Animated 4-Step Hexagonal Process Stage (auto-cycles every 3s, unaffected by hover) */}
        <div className="relative max-w-6xl mx-auto">
          {/* Desktop Animated Stepped Connector Lines */}
          <svg
            aria-hidden="true"
            viewBox="0 0 1200 340"
            preserveAspectRatio="none"
            className="hidden lg:block pointer-events-none absolute inset-x-0 top-0 w-full h-[325px] z-0"
          >
            {[
              "M 150 22 L 270 116 L 270 268 L 420 298 L 420 268",
              "M 450 22 L 570 116 L 570 268 L 720 298 L 720 268",
              "M 750 22 L 870 116 L 870 268 L 1020 298 L 1020 268",
            ].map((pathD, idx) => {
              const isLit = idx === activeIndex || idx + 1 === activeIndex;
              return (
                <g key={pathD}>
                  <path
                    d={pathD}
                    fill="none"
                    stroke="#D6E6FF"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d={pathD}
                    fill="none"
                    stroke={isLit ? "#0B6EFD" : "#60A5FA"}
                    strokeWidth={isLit ? "3" : "2"}
                    strokeDasharray="10 14"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="animate-dash-flow transition-colors duration-500"
                  />
                  <circle
                    cx={420 + idx * 300}
                    cy={268}
                    r="5"
                    fill={isLit ? "#FBBF24" : "#0B6EFD"}
                    className="transition-colors duration-500"
                  />
                </g>
              );
            })}
          </svg>

          {/* 4 Hexagonal Step Columns */}
          <div className="relative z-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-6">
            {STEPS.map((step, idx) => {
              const active = idx === activeIndex;
              return (
                <div
                  key={step.number}
                  className="flex flex-col items-center text-center"
                >
                  {/* Number Badge Circle */}
                  <div
                    className={`w-11 h-11 rounded-full border-2 flex items-center justify-center text-sm font-extrabold mb-4 transition-all duration-500 ${
                      active
                        ? "bg-[#0B6EFD] border-[#0B6EFD] text-white shadow-[0_8px_22px_rgba(11,110,253,0.32)] scale-110"
                        : "bg-white border-[#0B6EFD]/60 text-[#0B6EFD]"
                    }`}
                  >
                    {step.number}
                  </div>

                  {/* Layered 3D Hexagon Container with Custom Step Illustration */}
                  <div
                    className={`relative w-44 sm:w-52 lg:w-full max-w-[216px] aspect-[200/220] flex items-center justify-center transition-transform duration-500 ${
                      active ? "-translate-y-2 scale-[1.03]" : ""
                    }`}
                  >
                    {/* Back Colored 3D Hexagon Base */}
                    <svg
                      viewBox="0 0 200 220"
                      className="absolute inset-0 w-full h-full translate-y-2.5 drop-shadow-[0_14px_26px_rgba(11,110,253,0.14)]"
                      aria-hidden="true"
                    >
                      <defs>
                        <linearGradient
                          id={`hexGrad-${step.number}`}
                          x1="0%"
                          y1="0%"
                          x2="100%"
                          y2="100%"
                        >
                          <stop
                            offset="0%"
                            stopColor={active ? "#0B6EFD" : "#3B82F6"}
                          />
                          <stop
                            offset="100%"
                            stopColor={active ? "#FBBF24" : "#0B6EFD"}
                          />
                        </linearGradient>
                      </defs>
                      <path d={HEX_PATH} fill={`url(#hexGrad-${step.number})`} />
                    </svg>

                    {/* Front Crisp White Hexagon Clipping Custom Illustration */}
                    <svg
                      viewBox="0 0 200 220"
                      className="relative z-10 w-[94%] h-[94%] drop-shadow-[0_10px_22px_rgba(15,23,42,0.07)] animate-hex-float"
                      style={{ animationDelay: `${idx * 0.4}s` }}
                    >
                      <defs>
                        <clipPath id={`hexClip-${step.number}`}>
                          <path d={HEX_PATH} />
                        </clipPath>
                      </defs>
                      <path d={HEX_PATH} fill="#FFFFFF" />
                      <image
                        href={step.image}
                        x="12"
                        y="18"
                        width="176"
                        height="184"
                        preserveAspectRatio="xMidYMid meet"
                        clipPath={`url(#hexClip-${step.number})`}
                      />
                      <path
                        d={HEX_PATH}
                        fill="none"
                        stroke={active ? "#D6E6FF" : "#F1F5F9"}
                        strokeWidth="2.5"
                      />
                    </svg>
                  </div>

                  {/* Step Title & Concise Caption */}
                  <div className="mt-5 max-w-[230px] space-y-1.5">
                    <h3
                      className={`text-base font-bold transition-colors ${
                        active ? "text-[#0B6EFD]" : "text-[#0F172A]"
                      }`}
                    >
                      {idx + 1}. {step.title}
                    </h3>
                    <p className="text-xs text-slate-600 leading-relaxed">
                      {step.caption}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
