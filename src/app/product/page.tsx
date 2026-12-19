import type { Metadata } from "next";
import Link from "next/link";
import {
  Users,
  CalendarCheck2,
  CreditCard,
  BookOpen,
  MessageSquareHeart,
  BarChart3,
  ArrowRight,
  Layers,
} from "lucide-react";
import { COMPANY } from "@/data/qodo";

export const metadata: Metadata = {
  title: `Product | ${COMPANY.brandName}`,
  description:
    "Explore Qodo's cloud education management platform covering student management, attendance, fees, academics, parent communication, and analytics.",
};

const PRODUCT_MODULES = [
  {
    title: "Student Management",
    desc: "Capture enquiries, digitize admissions, organize class/course directories, and issue bonafide or leaving certificates.",
    icon: Users,
  },
  {
    title: "Attendance",
    desc: "Track daily student and staff attendance in real time across preschool batches, school sections, and college departments.",
    icon: CalendarCheck2,
  },
  {
    title: "Fee Management",
    desc: "Automate fee schedules, course-wise fee slabs, payment tracking, due reminders, and instant digital receipts.",
    icon: CreditCard,
  },
  {
    title: "Academic Management",
    desc: "Manage classes, subjects, daily homework, timetables, and PTM slot scheduling from one workspace.",
    icon: BookOpen,
  },
  {
    title: "Parent Communication",
    desc: "Send instant announcements, daily child observations, health notes, and updates straight to the parent mobile app.",
    icon: MessageSquareHeart,
  },
  {
    title: "Reports & Analytics",
    desc: "Monitor admissions trends, fee collections vs. pending dues, and daily attendance metrics at a glance.",
    icon: BarChart3,
  },
];

export default function ProductPage() {
  return (
    <div className="bg-white text-slate-900">
      {/* Header Band */}
      <section className="bg-[#F5F9FF] pt-32 pb-14 lg:pt-36 lg:pb-16 border-b border-blue-100/80">
        <div className="w-full px-6 sm:px-12 lg:px-24">
          <div className="max-w-2xl space-y-4">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#EBF3FF] border border-[#D6E6FF] text-[#0B6EFD] text-xs sm:text-sm font-semibold">
              <Layers className="w-4 h-4 shrink-0" />
              <span>Qodo Product</span>
            </div>

            <h1 className="text-3xl sm:text-5xl font-extrabold text-[#0F172A] leading-[1.12] tracking-tight">
              One Platform for{" "}
              <span className="relative inline-block text-[#0B6EFD] pb-2">
                Every Campus
                <svg
                  aria-hidden="true"
                  viewBox="0 0 220 14"
                  preserveAspectRatio="none"
                  className="absolute left-0 bottom-0 w-full h-2.5"
                >
                  <path d="M2,10 Q110,1 218,8 Q110,10 2,13 Z" fill="#FBBF24" />
                </svg>
              </span>
            </h1>

            <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
              {COMPANY.description}
            </p>
          </div>
        </div>
      </section>

      {/* Core Modules Grid */}
      <section className="py-14 lg:py-20">
        <div className="w-full px-6 sm:px-12 lg:px-24 space-y-12">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {PRODUCT_MODULES.map((mod) => {
              const Icon = mod.icon;
              return (
                <article
                  key={mod.title}
                  className="rounded-3xl border border-slate-200/80 bg-white p-7 space-y-4 shadow-[0_8px_28px_rgba(15,23,42,0.04)] hover:border-[#0B6EFD]/40 hover:shadow-[0_16px_40px_rgba(11,110,253,0.10)] transition-all"
                >
                  <div className="w-11 h-11 rounded-2xl bg-[#EBF3FF] text-[#0B6EFD] flex items-center justify-center">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h2 className="text-xl font-bold text-[#0F172A]">
                    {mod.title}
                  </h2>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {mod.desc}
                  </p>
                </article>
              );
            })}
          </div>

          <div className="pt-2 flex flex-wrap items-center gap-4">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#0B6EFD] hover:bg-[#0856CC] text-white text-sm font-semibold shadow-[0_10px_24px_rgba(11,110,253,0.22)] transition-all"
            >
              <span>Book a Demo</span>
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
      </section>
    </div>
  );
}
