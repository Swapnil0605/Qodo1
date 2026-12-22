"use client";

import { useState } from "react";

interface CapabilityItem {
  id: string;
  title: string;
  description: string;
  image: string;
  angleDeg: number;
  side: "left" | "right";
}

const CAPABILITIES: CapabilityItem[] = [
  {
    id: "education-management",
    title: "Education Management",
    description:
      "Run daily campus operations for preschools, K12 schools and colleges from one connected cloud dashboard.",
    image: "/media/images/Education%20Management.png",
    angleDeg: -120,
    side: "left",
  },
  {
    id: "student-information",
    title: "Student Information Management",
    description:
      "Keep enquiries, digital admissions, class allocations and searchable student profiles organized in one place.",
    image: "/media/images/Student%20Information%20Management.png",
    angleDeg: -60,
    side: "right",
  },
  {
    id: "academic-administration",
    title: "Academic Administration",
    description:
      "Manage classes, departments, timetables, daily homework, live attendance and PTM schedules smoothly.",
    image: "/media/images/Academic%20Administration.png",
    angleDeg: 180,
    side: "left",
  },
  {
    id: "communication-collaboration",
    title: "Communication & Collaboration",
    description:
      "Share announcements, daily observations, health notes and homework updates across admins, teachers and parents.",
    image: "/media/images/Communication%20%26%20Collaboration.png",
    angleDeg: 0,
    side: "right",
  },
  {
    id: "customised-solutions",
    title: "Customised Solutions",
    description:
      "Configure fee slabs, role based permissions and digital certificate formats to match how your campus works.",
    image: "/media/images/Customised%20Solutions.png",
    angleDeg: 120,
    side: "left",
  },
  {
    id: "digital-transformation",
    title: "Digital Transformation",
    description:
      "Replace paper registers and scattered spreadsheets with guided data migration and instant digital receipts.",
    image: "/media/images/Digital%20Transformation.png",
    angleDeg: 60,
    side: "right",
  },
];

// Orbital coordinate frame: 520x520 square canvas centered at (260, 260)
const CANVAS = 520;
const CENTER = CANVAS / 2;
const ORBIT_R = 186;
const INNER_R = 84;

function getPoint(angleDeg: number, radius: number) {
  const rad = (angleDeg * Math.PI) / 180;
  return {
    x: CENTER + radius * Math.cos(rad),
    y: CENTER + radius * Math.sin(rad),
  };
}

export function CapabilitiesOrbitalSection() {
  const [activeId, setActiveId] = useState<string | null>(null);
  const activeItem = CAPABILITIES.find((item) => item.id === activeId) ?? null;

  return (
    <section className="py-14 lg:py-20 bg-white border-b border-slate-100 overflow-hidden">
      <div className="w-full px-6 sm:px-12 lg:px-24">
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-10 xl:gap-6 items-center">
          {/* Left Column: Section Heading & Intro */}
          <div className="xl:col-span-4 space-y-4">
            <div className="inline-flex items-center gap-3 text-xs font-bold uppercase tracking-[0.2em] text-[#0B6EFD]">
              <span aria-hidden="true" className="w-7 h-[2px] bg-[#0B6EFD] rounded-full" />
              <span>Our Capabilities</span>
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-[2.55rem] font-extrabold text-[#0F172A] tracking-tight leading-[1.12]">
              Complete Solutions
              <br />
              for Education
              <br />
              <span className="text-[#0B6EFD]">Management</span>
            </h2>

            <p className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-md">
              From student records and daily academics to parent communication and custom configuration, Qodo delivers connected workflows for every campus need.
            </p>

            {/* Hover detail readout on desktop without crowding default layout */}
            <div className="hidden md:block min-h-[76px] pt-1">
              {activeItem && (
                <div className="rounded-2xl border border-[#D6E6FF] bg-[#F5F9FF] px-4 py-3 transition-all duration-200">
                  <p className="text-xs font-bold uppercase tracking-wider text-[#0B6EFD]">
                    {activeItem.title}
                  </p>
                  <p className="mt-1 text-xs sm:text-sm text-slate-700 leading-relaxed">
                    {activeItem.description}
                  </p>
                </div>
              )}
            </div>
          </div>

          {/* Right Column: Orbital Circle Diagram (Desktop & Tablet) */}
          <div className="xl:col-span-8 flex items-center justify-center">
            <div className="hidden md:flex relative w-full h-[400px] lg:h-[470px] xl:h-[460px] 2xl:h-[520px] items-center justify-center">
              <div
                className="relative shrink-0 md:scale-[0.76] lg:scale-[0.90] xl:scale-[0.88] 2xl:scale-100 origin-center transition-transform duration-300"
                style={{ width: `${CANVAS}px`, height: `${CANVAS}px` }}
              >
                {/* Orbit Rings, Spokes & Accent Dots */}
                <svg
                  viewBox={`0 0 ${CANVAS} ${CANVAS}`}
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 w-full h-full"
                >
                  {/* Outer circle track */}
                  <circle
                    cx={CENTER}
                    cy={CENTER}
                    r={ORBIT_R}
                    fill="none"
                    stroke="#E2E8F0"
                    strokeWidth="1.5"
                  />

                  {/* Top & Bottom orbit accent dots */}
                  <circle cx={CENTER} cy={CENTER - ORBIT_R} r="4" fill="#0B6EFD" />
                  <circle cx={CENTER} cy={CENTER + ORBIT_R} r="4" fill="#0B6EFD" />

                  {/* Dashed spokes from center to each capability node */}
                  {CAPABILITIES.map((cap) => {
                    const edgeStart = getPoint(cap.angleDeg, INNER_R);
                    const edgeEnd = getPoint(cap.angleDeg, ORBIT_R);
                    const isActive = activeId === cap.id;
                    return (
                      <line
                        key={`spoke-${cap.id}`}
                        x1={edgeStart.x}
                        y1={edgeStart.y}
                        x2={edgeEnd.x}
                        y2={edgeEnd.y}
                        stroke={isActive ? "#0B6EFD" : "#E2E8F0"}
                        strokeWidth={isActive ? "1.75" : "1.25"}
                        strokeDasharray="4 4"
                        className="transition-colors duration-300"
                      />
                    );
                  })}

                  {/* Inner dashed brand ring */}
                  <circle
                    cx={CENTER}
                    cy={CENTER}
                    r={INNER_R}
                    fill="#FFFFFF"
                    stroke="#0B6EFD"
                    strokeOpacity="0.45"
                    strokeWidth="1.5"
                    strokeDasharray="4 5"
                  />

                  {/* Subtle cardinal dots on the inner ring */}
                  {[-45, 45, 135, -135].map((deg) => {
                    const pt = getPoint(deg, INNER_R);
                    return (
                      <circle
                        key={`inner-dot-${deg}`}
                        cx={pt.x}
                        cy={pt.y}
                        r="3"
                        fill="#0B6EFD"
                      />
                    );
                  })}
                </svg>

                {/* Center Qodo Hub */}
                <div
                  className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center justify-center rounded-full pointer-events-none select-none"
                  style={{ width: `${INNER_R * 1.65}px`, height: `${INNER_R * 1.65}px` }}
                >
                  <img
                    src="/media/images/qodo-logo.png"
                    alt="Qodo Platform"
                    className="w-24 h-auto object-contain"
                  />
                  <span className="mt-1 text-[10px] font-bold uppercase tracking-[0.22em] text-slate-500">
                    Platform
                  </span>
                </div>

                {/* 6 Orbital Capability Nodes */}
                {CAPABILITIES.map((cap) => {
                  const pt = getPoint(cap.angleDeg, ORBIT_R);
                  const isActive = activeId === cap.id;
                  const isLeft = cap.side === "left";

                  return (
                    <div
                      key={cap.id}
                      onMouseEnter={() => setActiveId(cap.id)}
                      onMouseLeave={() => setActiveId(null)}
                      className="absolute -translate-x-1/2 -translate-y-1/2 group"
                      style={{
                        left: `${(pt.x / CANVAS) * 100}%`,
                        top: `${(pt.y / CANVAS) * 100}%`,
                      }}
                    >
                      {/* Circular Image Node */}
                      <button
                        type="button"
                        onClick={() =>
                          setActiveId((prev) => (prev === cap.id ? null : cap.id))
                        }
                        onFocus={() => setActiveId(cap.id)}
                        onBlur={() => setActiveId(null)}
                        aria-label={cap.title}
                        aria-pressed={isActive}
                        className={`relative w-[100px] h-[100px] rounded-full bg-white p-1 border-2 transition-all duration-300 cursor-pointer overflow-hidden ${
                          isActive
                            ? "border-[#0B6EFD] scale-105 shadow-[0_14px_34px_rgba(11,110,253,0.22)]"
                            : "border-slate-200 shadow-[0_10px_28px_rgba(15,23,42,0.08)]"
                        }`}
                      >
                        <img
                          src={cap.image}
                          alt={cap.title}
                          className="w-full h-full rounded-full object-cover"
                        />
                      </button>

                      {/* External Label + Connector Dash & Dot */}
                      <div
                        className={`pointer-events-none absolute top-1/2 -translate-y-1/2 flex items-center gap-2 w-36 ${
                          isLeft
                            ? "right-full mr-1.5 flex-row justify-end text-right"
                            : "left-full ml-1.5 flex-row-reverse justify-end text-left"
                        }`}
                      >
                        <span
                          className={`text-[13px] font-bold leading-snug transition-colors duration-200 ${
                            isActive ? "text-[#0B6EFD]" : "text-[#0F172A]"
                          }`}
                        >
                          {cap.title}
                        </span>
                        <span
                          aria-hidden="true"
                          className={`w-2 h-2 rounded-full shrink-0 transition-transform duration-200 ${
                            isActive
                              ? "bg-[#FBBF24] scale-125"
                              : "bg-[#0B6EFD]"
                          }`}
                        />
                        <span
                          aria-hidden="true"
                          className="w-3.5 h-[1px] bg-slate-300 shrink-0"
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Mobile Fallback Grid (< md) */}
            <div className="md:hidden w-full space-y-6">
              <div className="flex justify-center">
                <div className="inline-flex items-center gap-3 rounded-full border border-dashed border-[#0B6EFD]/50 bg-[#F5F9FF] px-5 py-2.5">
                  <img
                    src="/media/images/qodo-logo.png"
                    alt="Qodo Platform"
                    className="h-7 w-auto object-contain"
                  />
                  <span className="text-xs font-bold uppercase tracking-widest text-[#0B6EFD]">
                    Unified Core
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {CAPABILITIES.map((cap) => (
                  <article
                    key={cap.id}
                    className="rounded-2xl border border-slate-200/90 bg-white p-4 sm:p-5 flex items-center gap-3.5 sm:gap-4 shadow-[0_6px_20px_rgba(15,23,42,0.04)]"
                  >
                    <div className="w-16 h-16 sm:w-18 sm:h-18 rounded-full border border-slate-200 p-1 shrink-0 overflow-hidden bg-white">
                      <img
                        src={cap.image}
                        alt={cap.title}
                        className="w-full h-full rounded-full object-cover"
                      />
                    </div>
                    <div className="space-y-1">
                      <h3 className="text-sm font-bold text-[#0F172A]">
                        {cap.title}
                      </h3>
                      <p className="text-xs text-slate-600 leading-relaxed">
                        {cap.description}
                      </p>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
