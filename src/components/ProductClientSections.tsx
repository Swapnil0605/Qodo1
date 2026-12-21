"use client";

import React, { useState } from "react";
import Link from "next/link";
import { CheckCircle2, ArrowRight, Smartphone, Cloud, ShieldCheck, Headphones, RefreshCw } from "lucide-react";

const PRODUCT_SCREENS = [
  {
    id: "admin-overview",
    label: "01. Admin Portal Overview",
    tag: "Leadership",
    title: "Live Campus Overview & Quick ERP Actions",
    desc: "Monitor total students, teachers, attendance, fee dues, and monthly enquiry-to-admission trends from one mobile screen.",
    image: "/media/images/super_portal1.png",
  },
  {
    id: "all-modules",
    label: "02. Unified Module Hub",
    tag: "Navigation",
    title: "All Academic Modules in One Hub",
    desc: "Quickly jump between students, staff, classes, timetables, certificates, and student observation notes.",
    image: "/media/images/super_menu.png",
  },
  {
    id: "preschool-batches",
    label: "03. Preschool Classrooms",
    tag: "Early Learning",
    title: "Preschool & Daycare Batch Setup",
    desc: "Organize Playgroup, Nursery, LKG, UKG, and Daycare batches with class teacher assignments.",
    image: "/media/images/preschool_classes.png",
  },
  {
    id: "school-classes",
    label: "04. K–12 School Classes",
    tag: "K–12",
    title: "Primary & Secondary Grade Mapping",
    desc: "Manage grades, sections, daily homework, and parent-teacher meeting schedules smoothly.",
    image: "/media/images/school_classes.png",
  },
  {
    id: "college-courses",
    label: "05. College Departments",
    tag: "Higher-Ed",
    title: "Departments & Degree Programmes",
    desc: "Configure B.Tech, B.Sc, B.A., B.Com, and MBA courses with faculty coordination and centralized student records.",
    image: "/media/images/college_classes.png",
  },
  {
    id: "preschool-fees",
    label: "06. Preschool Fee Collection",
    tag: "Finance",
    title: "Expected vs. Collected Fee Tracking",
    desc: "Filter students by batch, track pending fee dues, send reminders, and issue instant digital receipts.",
    image: "/media/images/fee_mangt_preschool.png",
  },
  {
    id: "college-fees",
    label: "07. Course-Wise College Fees",
    tag: "Finance",
    title: "Course-Wise Fee Slabs & Analytics",
    desc: "Track semester fee slabs, collected revenue, and department-wise pending analytics in real time.",
    image: "/media/images/fee_mangt_clg.png",
  },
  {
    id: "staff-roles",
    label: "08. Staff & Role Permissions",
    tag: "Access Control",
    title: "Staff Onboarding & Role Portals",
    desc: "Add teachers, faculty, and school admins with granular permissions tailored to each role.",
    image: "/media/images/staff_mem_add.png",
  },
  {
    id: "student-notes",
    label: "09. Student Notes & Parent Sync",
    tag: "Communication",
    title: "Categorized Observations for Parents",
    desc: "Share academic, behaviour, and health notes directly with parents through the mobile app.",
    image: "/media/images/student_note.png",
  },
  {
    id: "certificates",
    label: "10. Digital Certificates",
    tag: "Documents",
    title: "Bonafide, Offer & Leaving Certificates",
    desc: "Approve and issue official digital certificates in minutes with zero paper queues.",
    image: "/media/images/certificate.png",
  },
];

interface PricingPlan {
  id: string;
  tier: string;
  name: string;
  audience: string;
  annualNote: string;
  termNote: string;
  popular?: boolean;
  features: string[];
  ctaLabel: string;
  queryPlan: string;
}

const SAAS_PLANS: PricingPlan[] = [
  {
    id: "preschool",
    tier: "Starter SaaS",
    name: "Early Learning",
    audience: "For Preschools, Playgroups & Daycares",
    annualNote: "Per-branch cloud subscription • Best annual value",
    termNote: "Flexible term-by-term cloud subscription",
    features: [
      "Playgroup, Nursery, LKG, UKG & Daycare batches",
      "Enquiries & paperless digital admissions",
      "Daily routines, health & behaviour notes",
      "Instant updates on the Parent Mobile App",
      "Automated fee schedules & digital receipts",
      "Guided onboarding & staff training",
    ],
    ctaLabel: "Get Preschool Pricing",
    queryPlan: "Early Learning SaaS Plan (Preschool)",
  },
  {
    id: "school",
    tier: "Most Popular",
    name: "Campus Pro",
    audience: "For K–12 Schools & Academies",
    annualNote: "Scaled by student strength • Annual billing",
    termNote: "Scaled by student strength • Term billing",
    popular: true,
    features: [
      "Everything in Early Learning",
      "Grade, section & class teacher allocation",
      "Live student & staff attendance tracking",
      "Homework, timetables & PTM slot scheduling",
      "Real-time fee collection & due reminders",
      "1-click digital bonafide & leaving certificates",
      "WhatsApp, Email & SMS alert integrations",
    ],
    ctaLabel: "Get School Pricing",
    queryPlan: "Campus Pro SaaS Plan (K-12 School)",
  },
  {
    id: "enterprise",
    tier: "Enterprise SaaS",
    name: "Higher-Ed & Multi-Campus",
    audience: "For Colleges, Institutes & Campus Groups",
    annualNote: "Custom multi-branch licensing • Dedicated SLA",
    termNote: "Custom semester licensing • Dedicated SLA",
    features: [
      "Everything in Campus Pro",
      "Departments, semesters & degree programmes",
      "B.Tech, B.Sc, B.A., B.Com & MBA course setup",
      "Course-wise fee slabs & pending analytics",
      "Centralized searchable student directory",
      "Multi-branch control & granular RBAC roles",
      "Full data migration & priority support",
    ],
    ctaLabel: "Request Enterprise Quote",
    queryPlan: "Enterprise SaaS Plan (College / Multi-Campus)",
  },
];

export function ProductInteractiveShowcase() {
  const [activeIdx, setActiveIdx] = useState(0);
  const current = PRODUCT_SCREENS[activeIdx];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
      {/* Left: 10 Screen Selectors */}
      <div className="lg:col-span-6 space-y-2">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          {PRODUCT_SCREENS.map((item, idx) => {
            const active = idx === activeIdx;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveIdx(idx)}
                className={`px-4 py-3 rounded-2xl border text-left transition-all cursor-pointer ${
                  active
                    ? "bg-[#0B6EFD] border-[#0B6EFD] text-white shadow-[0_10px_24px_rgba(11,110,253,0.24)]"
                    : "bg-white border-slate-200/90 text-slate-700 hover:border-[#0B6EFD]/45 hover:bg-[#F5F9FF]"
                }`}
              >
                <div
                  className={`text-[11px] font-bold uppercase tracking-wider ${
                    active ? "text-blue-100" : "text-[#0B6EFD]"
                  }`}
                >
                  {item.tag}
                </div>
                <div className="text-sm font-bold mt-0.5 truncate">
                  {item.label}
                </div>
              </button>
            );
          })}
        </div>

        {/* Active Screen Description Card */}
        <div className="mt-4 rounded-2xl border border-[#D6E6FF] bg-[#F5F9FF] p-5 space-y-1.5">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#0B6EFD]">
            <Smartphone className="w-4 h-4" />
            <span>{current.tag}</span>
          </div>
          <h3 className="text-lg font-bold text-[#0F172A]">{current.title}</h3>
          <p className="text-sm text-slate-600 leading-relaxed">{current.desc}</p>
        </div>
      </div>

      {/* Right: Real Qodo Phone Screenshot Preview */}
      <div className="lg:col-span-6 flex items-center justify-center">
        <div className="relative w-full max-w-[360px] mx-auto flex items-center justify-center rounded-3xl bg-[#F5F9FF] border border-[#D6E6FF] p-6 shadow-[0_16px_44px_rgba(11,110,253,0.08)]">
          <img
            src={current.image}
            alt={current.title}
            className="w-full max-h-[500px] object-contain"
          />
        </div>
      </div>
    </div>
  );
}

export function SaasPricingSection() {
  const [billing, setBilling] = useState<"annual" | "term">("annual");

  return (
    <section
      id="pricing"
      className="bg-[#F5F9FF] py-14 lg:py-20 border-y border-blue-100/80 scroll-mt-24"
    >
      <div className="w-full px-6 sm:px-12 lg:px-24 space-y-10">
        {/* Pricing Header + Billing Cycle Toggle */}
        <div className="max-w-3xl mx-auto text-center space-y-4">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#0B6EFD]">
            Qodo SaaS Product Pricing
          </p>

          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0F172A] tracking-tight">
            Simple Cloud Subscription for{" "}
            <span className="relative inline-block text-[#0B6EFD] pb-2">
              Every Campus
              <svg
                aria-hidden="true"
                viewBox="0 0 240 14"
                preserveAspectRatio="none"
                className="absolute left-0 bottom-0 w-full h-2.5"
              >
                <path d="M2,10 Q120,1 238,8 Q120,10 2,13 Z" fill="#FBBF24" />
              </svg>
            </span>
          </h2>

          <p className="text-sm sm:text-base text-slate-600 max-w-xl mx-auto">
            Pay only for what your institution needs. Hosted in the cloud with automatic updates, mobile access, and onboarding included.
          </p>

          {/* Annual vs Term Billing Toggle */}
          <div className="pt-2 flex justify-center">
            <div className="inline-flex items-center p-1 rounded-full bg-white border border-[#D6E6FF] shadow-sm">
              <button
                type="button"
                onClick={() => setBilling("annual")}
                className={`px-5 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                  billing === "annual"
                    ? "bg-[#0B6EFD] text-white shadow-sm"
                    : "text-slate-600 hover:text-[#0F172A]"
                }`}
              >
                Annual Subscription
              </button>
              <button
                type="button"
                onClick={() => setBilling("term")}
                className={`px-5 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                  billing === "term"
                    ? "bg-[#0B6EFD] text-white shadow-sm"
                    : "text-slate-600 hover:text-[#0F172A]"
                }`}
              >
                Term / Quarterly
              </button>
            </div>
          </div>
        </div>

        {/* 3 SaaS Pricing Tier Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-7 items-stretch">
          {SAAS_PLANS.map((plan) => (
            <article
              key={plan.id}
              className={`rounded-3xl bg-white p-7 sm:p-8 flex flex-col justify-between transition-all ${
                plan.popular
                  ? "border-2 border-[#0B6EFD] shadow-[0_22px_54px_rgba(11,110,253,0.14)] relative"
                  : "border border-slate-200/90 shadow-[0_10px_30px_rgba(15,23,42,0.04)]"
              }`}
            >
              <div className="space-y-6">
                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`inline-block px-3 py-1 rounded-full text-xs font-bold ${
                        plan.popular
                          ? "bg-[#FBBF24] text-slate-950"
                          : "bg-[#EBF3FF] text-[#0B6EFD]"
                      }`}
                    >
                      {plan.tier}
                    </span>
                    <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
                      Cloud SaaS
                    </span>
                  </div>

                  <h3 className="text-2xl font-extrabold text-[#0F172A] pt-1">
                    {plan.name}
                  </h3>
                  <p className="text-sm text-slate-600">{plan.audience}</p>
                </div>

                {/* Pricing Box */}
                <div className="rounded-2xl bg-[#F5F9FF] border border-[#D6E6FF] p-4 space-y-1">
                  <div className="text-xl font-extrabold text-[#0F172A]">
                    Custom SaaS Quote
                  </div>
                  <p className="text-xs font-medium text-[#0B6EFD]">
                    {billing === "annual" ? plan.annualNote : plan.termNote}
                  </p>
                </div>

                {/* Included Capabilities */}
                <ul className="space-y-2.5">
                  {plan.features.map((feat) => (
                    <li
                      key={feat}
                      className="flex items-start gap-2.5 text-sm text-slate-700"
                    >
                      <CheckCircle2 className="w-4 h-4 text-[#0B6EFD] shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-8">
                <Link
                  href={`/contact?institution=${encodeURIComponent(plan.queryPlan)}`}
                  className={`w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full text-sm font-semibold transition-all ${
                    plan.popular
                      ? "bg-[#0B6EFD] hover:bg-[#0856CC] text-white shadow-[0_10px_24px_rgba(11,110,253,0.25)]"
                      : "bg-[#EBF3FF] hover:bg-[#0B6EFD] text-[#0B6EFD] hover:text-white"
                  }`}
                >
                  <span>{plan.ctaLabel}</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </article>
          ))}
        </div>

        {/* Included Across Every Plan Strip */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 pt-2">
          {[
            {
              icon: Cloud,
              title: "100% Cloud Hosted",
              desc: "No local servers or IT maintenance needed.",
            },
            {
              icon: ShieldCheck,
              title: "Role-Based Access",
              desc: "Separate scoped views for admins, staff & parents.",
            },
            {
              icon: RefreshCw,
              title: "Guided Data Migration",
              desc: "We import your student rosters & fee slabs.",
            },
            {
              icon: Headphones,
              title: "Ongoing Support",
              desc: "Training & technical help from our Pune team.",
            },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="rounded-2xl bg-white border border-slate-200/80 p-4 flex items-start gap-3"
              >
                <div className="w-9 h-9 rounded-xl bg-[#EBF3FF] text-[#0B6EFD] flex items-center justify-center shrink-0">
                  <Icon className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-sm font-bold text-[#0F172A]">
                    {item.title}
                  </div>
                  <div className="text-xs text-slate-600 mt-0.5">{item.desc}</div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
