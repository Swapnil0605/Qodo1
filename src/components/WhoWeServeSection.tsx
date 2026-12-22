"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

interface InstitutionPanel {
  id: string;
  index: string;
  title: string;
  href: string;
  description: string;
  features: string[];
  image: string;
  imageAlt: string;
  objectPosition: string;
}

const PANELS: InstitutionPanel[] = [
  {
    id: "preschools",
    index: "01",
    title: "Preschools & Daycares",
    href: "/services/preschool",
    description:
      "Streamline child management, daily classroom observations, instant parent communication and automated fee management.",
    features: [
      "Class and daycare management.",
      "Daily child observations and parent updates.",
      "Fee schedules and digital receipts.",
    ],
    image: "/media/images/preschool-student.jpg",
    imageAlt: "Preschool student learning in classroom",
    objectPosition: "object-[50%_38%]",
  },
  {
    id: "schools",
    index: "02",
    title: "K12 Schools",
    href: "/services/school",
    description:
      "Unify class management, teacher coordination, live attendance, homework tracking and everyday school administration.",
    features: [
      "Class and section management.",
      "Attendance and homework tracking.",
      "PTM scheduling and fee management.",
    ],
    image: "/media/images/school-student.webp",
    imageAlt: "K12 school student studying with textbooks",
    objectPosition: "object-[50%_20%]",
  },
  {
    id: "colleges",
    index: "03",
    title: "Colleges & Institutes",
    href: "/services/college",
    description:
      "Centralize academic departments, degree courses, faculty coordination and institutional student records on one platform.",
    features: [
      "Department and degree management.",
      "Faculty and student records.",
      "Course wise fee management.",
    ],
    image: "/media/images/college-student.png",
    imageAlt: "College students collaborating on laptop",
    objectPosition: "object-[50%_30%]",
  },
];

export function WhoWeServeSection() {
  const [activeId, setActiveId] = useState<string>("preschools");
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    if (isHovered) return;
    const timer = setInterval(() => {
      setActiveId((prev) => {
        const idx = PANELS.findIndex((p) => p.id === prev);
        return PANELS[(idx + 1) % PANELS.length].id;
      });
    }, 3000);
    return () => clearInterval(timer);
  }, [isHovered]);

  return (
    <section
      id="who-we-serve"
      className="bg-[#F5F9FF] py-14 lg:py-18 border-t border-blue-100/80 overflow-hidden"
    >
      <div className="w-full px-6 sm:px-12 lg:px-24">
        {/* Horizontal Structure: Stacked below xl (clean 1024px fit), Left Narrow Heading | Gap | 3 Panels on xl+ */}
        <div className="flex flex-col xl:flex-row xl:items-stretch gap-8 xl:gap-12">
          {/* Far-Left Dedicated Narrow Vertical Heading Column on xl+ */}
          <div className="xl:w-[230px] shrink-0 flex flex-col justify-between py-2">
            <div className="space-y-4">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#0B6EFD]">
                Who We Serve
              </p>

              <h2 className="text-3xl xl:text-[34px] font-extrabold text-[#0F172A] leading-[1.15] tracking-tight">
                Built for Every{" "}
                <span className="relative inline-block text-[#0B6EFD] pb-2">
                  Institution
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 220 14"
                    preserveAspectRatio="none"
                    className="absolute left-0 bottom-0 w-full h-2"
                  >
                    <path
                      d="M2,10 Q110,1 218,8 Q110,10 2,13 Z"
                      fill="#FBBF24"
                    />
                  </svg>
                </span>
              </h2>

              <p className="text-sm text-slate-600 leading-relaxed pt-1">
                Purpose-built workflows tailored to how each campus teaches and operates.
              </p>
            </div>

            {/* Subtle Desktop Active Indicator */}
            <div className="hidden lg:flex items-center gap-2 pt-8">
              {PANELS.map((p) => {
                const isActive = p.id === activeId;
                return (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => setActiveId(p.id)}
                    aria-label={`Select ${p.title}`}
                    className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                      isActive
                        ? "w-8 bg-[#0B6EFD]"
                        : "w-2.5 bg-blue-200 hover:bg-blue-300"
                    }`}
                  />
                );
              })}
            </div>
          </div>

          {/* Right Side: Interactive Horizontal Accordion Panels (all 3 fit cleanly inside flex-1) */}
          <div
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
            className="flex-1 min-w-0 flex flex-col lg:flex-row gap-3.5 xl:gap-4 lg:h-[460px] xl:h-[490px]"
          >
            {PANELS.map((panel) => {
              const isExpanded = panel.id === activeId;
              return (
                <article
                  key={panel.id}
                  role="button"
                  tabIndex={0}
                  aria-expanded={isExpanded}
                  onMouseEnter={() => setActiveId(panel.id)}
                  onFocus={() => setActiveId(panel.id)}
                  onClick={() => setActiveId(panel.id)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      setActiveId(panel.id);
                    }
                  }}
                  className={`relative min-w-0 rounded-3xl overflow-hidden border transition-[flex-grow,background-color,border-color,box-shadow] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] cursor-pointer outline-none focus-visible:ring-2 focus-visible:ring-[#0B6EFD] ${
                    isExpanded
                      ? "lg:flex-[3.4] bg-white border-[#D6E6FF] shadow-[0_18px_44px_rgba(11,110,253,0.10)]"
                      : "lg:flex-[1] bg-[#EBF3FF] hover:bg-[#DCEBFF] border-[#D6E6FF] shadow-[0_6px_18px_rgba(15,23,42,0.03)]"
                  }`}
                >
                  {/* COLLAPSED STATE (Desktop Vertical Rotated Title) */}
                  <div
                    className={`hidden lg:flex absolute inset-0 flex-col items-center justify-between py-7 px-3 transition-opacity duration-300 ${
                      isExpanded
                        ? "opacity-0 pointer-events-none"
                        : "opacity-100 delay-150"
                    }`}
                  >
                    <span className="text-xs font-bold tracking-widest text-[#0B6EFD]">
                      {panel.index}
                    </span>

                    <h3 className="text-[17px] font-bold text-[#0F172A] tracking-tight whitespace-nowrap [writing-mode:vertical-rl] rotate-180">
                      {panel.title}
                    </h3>

                    <span className="w-2.5 h-2.5 rounded-full bg-[#FBBF24]" />
                  </div>

                  {/* MOBILE COLLAPSED HEADER (< lg) */}
                  {!isExpanded && (
                    <div className="lg:hidden px-6 py-5 flex items-center justify-between gap-4">
                      <div className="flex items-center gap-3">
                        <span className="text-xs font-bold text-[#0B6EFD]">
                          {panel.index}
                        </span>
                        <h3 className="text-lg font-bold text-[#0F172A]">
                          {panel.title}
                        </h3>
                      </div>
                      <ArrowRight className="w-4 h-4 text-[#0B6EFD]" />
                    </div>
                  )}

                  {/* EXPANDED STATE CONTENT (out-of-flow on lg so collapsed panels never inherit min-width) */}
                  <div
                    className={`lg:absolute lg:inset-0 h-full transition-opacity duration-300 ${
                      isExpanded
                        ? "opacity-100 lg:delay-150"
                        : "hidden lg:block lg:opacity-0 lg:pointer-events-none"
                    }`}
                  >
                    <div className="h-full w-full grid grid-cols-1 md:grid-cols-12">
                      {/* Left Portrait Image */}
                      <div className="md:col-span-5 relative h-64 md:h-full bg-slate-100 overflow-hidden">
                        <img
                          src={panel.image}
                          alt={panel.imageAlt}
                          className={`w-full h-full object-cover ${panel.objectPosition}`}
                        />
                      </div>

                      {/* Right Content */}
                      <div className="md:col-span-7 p-6 sm:p-7 xl:p-8 flex flex-col justify-between bg-white">
                        <div className="space-y-3.5">
                          <div className="flex items-center gap-2.5">
                            <span className="h-1.5 w-6 rounded-full bg-[#FBBF24]" />
                            <span className="text-xs font-bold uppercase tracking-wider text-[#0B6EFD]">
                              {panel.index}
                            </span>
                          </div>

                          <h3 className="text-2xl xl:text-[26px] font-extrabold text-[#0F172A] leading-tight">
                            {panel.title}
                          </h3>

                          <p className="text-sm text-slate-600 leading-relaxed">
                            {panel.description}
                          </p>

                          <ul className="space-y-2 pt-2 border-t border-slate-100">
                            {panel.features.map((feat) => (
                              <li
                                key={feat}
                                className="flex items-start gap-2.5 text-sm text-slate-700"
                              >
                                <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-[#0B6EFD] shrink-0" />
                                <span>{feat}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        <div className="pt-5">
                          <Link
                            href={panel.href}
                            onClick={(e) => e.stopPropagation()}
                            className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#0B6EFD] hover:bg-[#0856CC] text-white text-sm font-semibold shadow-[0_8px_20px_rgba(11,110,253,0.22)] transition-all"
                          >
                            <span>Explore Features</span>
                            <ArrowRight className="w-4 h-4" />
                          </Link>
                        </div>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
