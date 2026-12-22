"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Users,
  CalendarCheck2,
  CreditCard,
  BookOpen,
  MessageSquareHeart,
  BarChart3,
  ShieldCheck,
  RefreshCw,
  Smartphone,
  GraduationCap,
  School,
  UserCheck,
  Building2,
  ArrowRight,
  Layers,
} from "lucide-react";

interface OrbitFeature {
  id: string;
  label: string;
  shortDesc: string;
  metric: string;
  angleDeg: number;
  icon: React.ComponentType<{ className?: string }>;
}

const OUTER_FEATURES: OrbitFeature[] = [
  {
    id: "student-management",
    label: "Student Management",
    shortDesc: "Enquiries, digital admissions, student directory & certificates.",
    metric: "Unified Directory",
    angleDeg: 0,
    icon: Users,
  },
  {
    id: "attendance",
    label: "Attendance",
    shortDesc: "Real time student and staff attendance tracking across batches.",
    metric: "Live Sync",
    angleDeg: 60,
    icon: CalendarCheck2,
  },
  {
    id: "fee-management",
    label: "Fee Management",
    shortDesc: "Automated fee slabs, expected vs. collected & digital receipts.",
    metric: "Auto Receipts",
    angleDeg: 120,
    icon: CreditCard,
  },
  {
    id: "academic-management",
    label: "Academic Management",
    shortDesc: "Classrooms, courses, homework, timetables & PTM scheduling.",
    metric: "All Curricula",
    angleDeg: 180,
    icon: BookOpen,
  },
  {
    id: "parent-communication",
    label: "Parent Communication",
    shortDesc: "Instant parent app updates, announcements & student notes.",
    metric: "Direct Alerts",
    angleDeg: 240,
    icon: MessageSquareHeart,
  },
  {
    id: "reports-analytics",
    label: "Reports & Analytics",
    shortDesc: "Admissions trends, fee dues & live metrics for leadership.",
    metric: "Live Insights",
    angleDeg: 300,
    icon: BarChart3,
  },
];

const INNER_ROLES = [
  {
    label: "Parents",
    angleDeg: 325,
    bg: "bg-[#091834] text-white",
    icon: Users,
  },
  {
    label: "Students",
    angleDeg: 40,
    bg: "bg-[#0B6EFD] text-white",
    icon: GraduationCap,
  },
  {
    label: "Teachers",
    angleDeg: 125,
    bg: "bg-[#0A4DA8] text-white",
    icon: UserCheck,
  },
  {
    label: "Admin",
    angleDeg: 205,
    bg: "bg-[#0284C7] text-white",
    icon: ShieldCheck,
  },
  {
    label: "Campuses",
    angleDeg: 270,
    bg: "bg-[#1E293B] text-white",
    icon: School,
  },
];

export function ManageEducationSection() {
  const [selectedId, setSelectedId] = useState<string>(OUTER_FEATURES[0].id);
  const activeFeature =
    OUTER_FEATURES.find((f) => f.id === selectedId) || OUTER_FEATURES[0];

  return (
    <section
      id="platform-features"
      className="relative overflow-hidden bg-white py-12 lg:py-16 border-t border-slate-100"
    >
      <div className="w-full px-6 sm:px-12 lg:px-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* LEFT COLUMN: Clean Narrative + 3 Core Value Pillars */}
          <div className="lg:col-span-5 space-y-6">
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-[#0B6EFD]">
              <Layers className="w-4 h-4" />
              <span>One Connected Campus</span>
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-[44px] font-extrabold text-[#0F172A] leading-[1.12] tracking-tight">
              Everything You Need to{" "}
              <span className="text-[#0B6EFD]">Manage Education.</span>
            </h2>

            {/* 3 Simple Value Pillars */}
            <div className="space-y-4 pt-2">
              <div className="flex items-start gap-3.5">
                <div className="w-9 h-9 rounded-xl bg-[#EBF3FF] text-[#0B6EFD] flex items-center justify-center shrink-0 mt-0.5">
                  <Building2 className="w-4 h-4" />
                </div>
                <p className="text-sm text-slate-600 leading-relaxed">
                  <strong className="text-slate-950 font-semibold">
                    Built for your whole team.
                  </strong>{" "}
                  Separate logins for principals, teachers, staff and parents.
                </p>
              </div>

              <div className="flex items-start gap-3.5">
                <div className="w-9 h-9 rounded-xl bg-[#EBF3FF] text-[#0B6EFD] flex items-center justify-center shrink-0 mt-0.5">
                  <RefreshCw className="w-4 h-4" />
                </div>
                <p className="text-sm text-slate-600 leading-relaxed">
                  <strong className="text-slate-950 font-semibold">
                    Less manual paperwork.
                  </strong>{" "}
                  Admissions, attendance, fees and certificates stay updated together.
                </p>
              </div>

              <div className="flex items-start gap-3.5">
                <div className="w-9 h-9 rounded-xl bg-[#EBF3FF] text-[#0B6EFD] flex items-center justify-center shrink-0 mt-0.5">
                  <Smartphone className="w-4 h-4" />
                </div>
                <p className="text-sm text-slate-600 leading-relaxed">
                  <strong className="text-slate-950 font-semibold">
                    Instant parent updates.
                  </strong>{" "}
                  Share homework, daily notes and fee receipts right on the app.
                </p>
              </div>
            </div>

            {/* Clean CTAs */}
            <div className="flex flex-wrap items-center gap-3.5 pt-3">
              <Link
                href="/services"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#0B6EFD] hover:bg-[#0856CC] text-white text-sm font-semibold shadow-[0_10px_24px_rgba(11,110,253,0.22)] transition-all"
              >
                <span>Explore All Modules</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center justify-center px-6 py-3.5 rounded-full border border-slate-300 hover:border-[#0B6EFD] text-slate-800 hover:text-[#0B6EFD] text-sm font-semibold transition-colors"
              >
                Request Demo
              </Link>
            </div>
          </div>

          {/* RIGHT COLUMN: Rotating Two-Ring Orbit Centered Around Sleek Mobile Mockup */}
          <div className="lg:col-span-7 flex items-center justify-center">
            <div
              className="orbit-stage relative flex w-[272px] h-[272px] min-[375px]:w-[324px] min-[375px]:h-[324px] sm:w-[540px] sm:h-[540px] lg:w-[504px] lg:h-[504px] xl:w-[606px] xl:h-[606px] lg:scale-[0.92] xl:scale-100 origin-center items-center justify-center select-none [--outer-r:112px] min-[375px]:[--outer-r:134px] sm:[--outer-r:232px] lg:[--outer-r:216px] xl:[--outer-r:264px] [--inner-r:160px] lg:[--inner-r:154px] xl:[--inner-r:186px]"
            >
              {/* Soft Ambient Radial Glow */}
              <div
                aria-hidden="true"
                className="absolute inset-12 rounded-full opacity-55 blur-2xl pointer-events-none"
                style={{
                  background:
                    "radial-gradient(circle, rgba(191, 219, 254, 0.75) 0%, rgba(255, 255, 255, 0) 70%)",
                }}
              />

              {/* Outer Dashed Orbit Track (2 * --outer-r) */}
              <div
                aria-hidden="true"
                className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-blue-200 pointer-events-none"
                style={{
                  width: "calc(var(--outer-r) * 2)",
                  height: "calc(var(--outer-r) * 2)",
                }}
              />

              {/* Inner Solid Orbit Track (2 * --inner-r) */}
              <div
                aria-hidden="true"
                className="hidden sm:block absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border border-blue-200/85 pointer-events-none"
                style={{
                  width: "calc(var(--inner-r) * 2)",
                  height: "calc(var(--inner-r) * 2)",
                }}
              />

              {/* OUTER ROTATING RING: 6 Core Qodo Features Centered Exactly on Outer Track */}
              <div className="absolute inset-0 animate-orbit-outer-ccw pointer-events-none">
                {OUTER_FEATURES.map((feat) => {
                  const Icon = feat.icon;
                  const active = feat.id === selectedId;
                  return (
                    <div
                      key={feat.id}
                      className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
                      style={{
                        transform: `rotate(${feat.angleDeg}deg) translateY(calc(-1 * var(--outer-r))) rotate(-${feat.angleDeg}deg)`,
                      }}
                    >
                      <button
                        type="button"
                        onClick={() => setSelectedId(feat.id)}
                        onMouseEnter={() => setSelectedId(feat.id)}
                        className={`pointer-events-auto animate-orbit-outer-cw w-[46px] h-[46px] min-[375px]:w-[54px] min-[375px]:h-[54px] sm:w-[68px] sm:h-[68px] lg:w-[66px] lg:h-[66px] xl:w-[78px] xl:h-[78px] rounded-full flex flex-col items-center justify-center p-1 sm:p-1.5 text-center transition-all cursor-pointer border ${active
                          ? "bg-white border-[#0B6EFD] shadow-[0_12px_30px_rgba(11,110,253,0.24)] scale-105"
                          : "bg-white/95 border-slate-200/90 shadow-[0_8px_22px_rgba(15,23,42,0.08)] hover:border-[#0B6EFD]/60"
                          }`}
                      >
                        <span
                          className={`w-4 h-4 min-[375px]:w-5 min-[375px]:h-5 sm:w-6 sm:h-6 lg:w-6 lg:h-6 xl:w-7 xl:h-7 rounded-lg flex items-center justify-center mb-0.5 sm:mb-1 ${active
                            ? "bg-[#0B6EFD] text-white"
                            : "bg-[#EBF3FF] text-[#0B6EFD]"
                            }`}
                        >
                          <Icon className="w-2.5 h-2.5 min-[375px]:w-3 min-[375px]:h-3 sm:w-3.5 sm:h-3.5" />
                        </span>
                        <span className="text-[6px] min-[375px]:text-[7px] sm:text-[8.5px] lg:text-[8.5px] xl:text-[9.5px] font-semibold text-slate-800 leading-[1.08] px-0.5 sm:px-1">
                          {feat.label}
                        </span>
                      </button>
                    </div>
                  );
                })}
              </div>

              {/* INNER ROTATING RING: 5 Stakeholder Role Nodes Centered Exactly on Inner Track */}
              <div className="hidden sm:block absolute inset-0 animate-orbit-cw pointer-events-none">
                {INNER_ROLES.map((role) => {
                  const Icon = role.icon;
                  return (
                    <div
                      key={role.label}
                      className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
                      style={{
                        transform: `rotate(${role.angleDeg}deg) translateY(calc(-1 * var(--inner-r))) rotate(-${role.angleDeg}deg)`,
                      }}
                    >
                      <div
                        className={`animate-orbit-ccw w-11 h-11 lg:w-11 lg:h-11 xl:w-[52px] xl:h-[52px] rounded-full ${role.bg} flex flex-col items-center justify-center shadow-[0_10px_24px_rgba(15,23,42,0.18)] border-2 border-white`}
                      >
                        <Icon className="w-3.5 h-3.5 lg:w-4 lg:h-4 mb-0.5" />
                        <span className="text-[8.5px] font-semibold leading-none">
                          {role.label}
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* CENTER MOBILE MOCKUP: Sleek Authentic Phone Proportions */}
              <div className="relative z-20 w-[70px] h-[136px] min-[375px]:w-[82px] min-[375px]:h-[158px] sm:w-[116px] sm:h-[230px] lg:w-[112px] lg:h-[220px] xl:w-[132px] xl:h-[262px] rounded-[16px] min-[375px]:rounded-[18px] sm:rounded-[24px] xl:rounded-[26px] border-[3px] sm:border-[5px] border-slate-900 bg-white shadow-[0_24px_60px_rgba(15,23,42,0.22)] overflow-hidden flex flex-col justify-between">
                {/* Top App Bar */}
                <div className="bg-[#0B6EFD] px-2 sm:px-3 pt-1.5 sm:pt-2 pb-1.5 sm:pb-3 text-white">
                  <div className="w-7 sm:w-10 h-1.5 sm:h-2.5 bg-slate-900/90 rounded-full mx-auto mb-1 sm:mb-2" />
                  <div className="flex items-center justify-between">
                    <span className="text-[8.5px] sm:text-[11px] font-bold tracking-tight">
                      Qodo
                    </span>
                    <span className="text-[6.5px] sm:text-[8px] bg-white/20 px-1 sm:px-1.5 py-0.5 rounded-full font-medium">
                      Live
                    </span>
                  </div>
                  <div className="text-[7px] sm:text-[9px] text-blue-100 mt-0.5 sm:mt-1 truncate">
                    {activeFeature.metric}
                  </div>
                </div>

                {/* Middle Dynamic Screen Content */}
                <div className="flex-1 p-1.5 sm:p-2.5 space-y-1 sm:space-y-2 bg-slate-50 flex flex-col justify-between">
                  <div className="p-1.5 sm:p-2 rounded-lg sm:rounded-xl bg-white border border-blue-200/90 shadow-sm space-y-0.5 sm:space-y-1">
                    <div className="text-[7.5px] sm:text-[9.5px] font-bold text-[#0B6EFD] leading-tight truncate">
                      {activeFeature.label}
                    </div>
                    <p className="text-[6.5px] sm:text-[8.5px] text-slate-600 leading-tight sm:leading-snug line-clamp-2 sm:line-clamp-3">
                      {activeFeature.shortDesc}
                    </p>
                  </div>

                  {/* Quick Module Grid (shown sm+ where phone has taller vertical budget) */}
                  <div className="hidden sm:grid grid-cols-3 gap-1">
                    {OUTER_FEATURES.map((item) => {
                      const Icon = item.icon;
                      const isCurrent = item.id === selectedId;
                      return (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => setSelectedId(item.id)}
                          className={`p-1 rounded-md border flex flex-col items-center justify-center gap-0.5 cursor-pointer transition-colors ${isCurrent
                            ? "bg-[#EBF3FF] border-[#0B6EFD] text-[#0B6EFD]"
                            : "bg-white border-slate-200/80 text-slate-600 hover:border-blue-200"
                            }`}
                        >
                          <Icon className="w-2.5 h-2.5" />
                          <span className="text-[6.5px] font-semibold leading-none truncate w-full text-center">
                            {item.label.split(" ")[0]}
                          </span>
                        </button>
                      );
                    })}
                  </div>

                  <div className="px-2 py-1 rounded-lg bg-white border border-slate-200/80 flex items-center justify-between text-[8px]">
                    <span className="font-semibold text-slate-700">Sync</span>
                    <span className="text-emerald-600 font-bold">● 98%</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
