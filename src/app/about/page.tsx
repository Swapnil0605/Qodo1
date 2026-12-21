import type { Metadata } from "next";
import Link from "next/link";
import {
  Building2,
  Target,
  Compass,
  Layers,
  Users,
  BookOpen,
  MessageSquareHeart,
  SlidersHorizontal,
  Sparkles,
  CheckCircle2,
  ArrowRight,
} from "lucide-react";
import { COMPANY } from "@/data/qodo";

export const metadata: Metadata = {
  title: `About Us | ${COMPANY.brandName}`,
  description:
    "Learn about Qodo by Qiro Tech Innovation Pvt. Ltd.—making education management simpler and smarter for preschools, K-12 schools, and colleges.",
};

const CAPABILITIES = [
  {
    title: "Education Management",
    description:
      "Run daily campus operations for preschools, K–12 schools, and colleges from one connected cloud dashboard.",
    icon: Layers,
  },
  {
    title: "Student Information Management",
    description:
      "Keep enquiries, digital admissions, class allocations, and searchable student profiles organized in one place.",
    icon: Users,
  },
  {
    title: "Academic Administration",
    description:
      "Manage classes, departments, timetables, daily homework, live attendance, and PTM schedules smoothly.",
    icon: BookOpen,
  },
  {
    title: "Communication & Collaboration",
    description:
      "Share announcements, daily observations, health notes, and homework updates across admins, teachers, and parents.",
    icon: MessageSquareHeart,
  },
  {
    title: "Customised Solutions",
    description:
      "Configure fee slabs, role-based permissions, and digital certificate formats to match how your campus works.",
    icon: SlidersHorizontal,
  },
  {
    title: "Digital Transformation",
    description:
      "Replace paper registers and scattered spreadsheets with guided data migration and instant digital receipts.",
    icon: Sparkles,
  },
];

const DIFFERENTIATORS = [
  {
    title: "Flexible Setup",
    description:
      "Adapts cleanly whether you run a preschool, a K–12 school, a college, or multiple campus branches.",
  },
  {
    title: "Institution-Specific Customisation",
    description:
      "We configure your batches, courses, fee structures, and staff permissions before your team goes live.",
  },
  {
    title: "Practical Daily Workflows",
    description:
      "Built around real daily tasks—attendance, fee collection, student notes, and certificates—so staff adopt it quickly.",
  },
  {
    title: "Dedicated Onboarding & Support",
    description:
      "Guided roster migration, hands-on staff training, and responsive support from our team in Pune.",
  },
];

export default function AboutPage() {
  return (
    <div className="bg-white text-slate-900">
      {/* 1. ABOUT HERO SECTION */}
      <section className="relative overflow-hidden bg-[#F5F9FF] pt-28 pb-14 lg:pt-32 lg:pb-18 border-b border-blue-100/80">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-20 right-0 w-[520px] h-[360px] rounded-full opacity-55 blur-3xl"
          style={{
            background:
              "radial-gradient(circle, rgba(191, 219, 254, 0.8) 0%, rgba(255, 255, 255, 0) 70%)",
          }}
        />

        <div className="relative z-10 w-full px-6 sm:px-12 lg:px-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
            <div className="lg:col-span-6 space-y-5">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#EBF3FF] border border-[#D6E6FF] text-[#0B6EFD] text-xs sm:text-sm font-semibold">
                <Building2 className="w-4 h-4 shrink-0" />
                <span>About Qodo</span>
              </div>

              <h1 className="text-3xl sm:text-5xl font-extrabold text-[#0F172A] leading-[1.12] tracking-tight">
                Making Education Management{" "}
                <span className="relative inline-block text-[#0B6EFD] pb-2">
                  Simpler and Smarter.
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 360 16"
                    preserveAspectRatio="none"
                    className="absolute left-0 bottom-0 w-full h-2.5"
                  >
                    <path
                      d="M4,11 Q180,2 356,9 Q180,11 4,14 Z"
                      fill="#FBBF24"
                    />
                  </svg>
                </span>
              </h1>

              <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-xl">
                Qodo is a cloud education management platform by {COMPANY.parentCompany}, built to help preschools, schools, and colleges manage daily operations with clarity.
              </p>

              <div className="pt-2">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#0B6EFD] hover:bg-[#0856CC] text-white text-sm sm:text-base font-semibold shadow-[0_10px_24px_rgba(11,110,253,0.24)] transition-all"
                >
                  <span>Book a Demo</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6 flex items-center justify-center">
              <div className="relative w-full max-w-[580px]">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-4 right-2 w-[78%] h-[88%] rounded-3xl bg-[#DCEBFF]/70"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute left-2 top-4 w-28 h-28 rounded-full bg-[#FDE076]/85"
                />
                <img
                  src="/media/images/hero3%20(2).png"
                  alt="Qodo Admin Dashboard and Mobile Portal"
                  className="relative z-10 w-full h-auto object-contain"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. WHO WE ARE (Approx 80-100 words) */}
      <section className="py-12 lg:py-16 bg-white border-b border-slate-100">
        <div className="w-full px-6 sm:px-12 lg:px-24">
          <div className="max-w-4xl mx-auto text-center space-y-4">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#0B6EFD]">
              Who We Are
            </p>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-[#0F172A] tracking-tight">
              Built for Real Campus Operations
            </h2>
            <p className="text-base sm:text-lg text-slate-600 leading-relaxed pt-1">
              Qodo is an education management platform developed by Qiro Tech Innovation Pvt. Ltd. We serve preschools, daycares, K–12 schools, colleges, and multi-branch educational groups. Managing an institution often involves scattered registers, manual fee tracking, and slow parent communication. Qodo solves this by bringing admissions, student directories, attendance, fee schedules, academics, digital certificates, and mobile communication into one cloud system. Our focus is replacing everyday paperwork with clear, dependable workflows for administrators, teachers, and families.
            </p>
          </div>
        </div>
      </section>

      {/* 3. OUR MISSION & VISION */}
      <section className="py-12 lg:py-16 bg-[#F5F9FF] border-b border-blue-100/80">
        <div className="w-full px-6 sm:px-12 lg:px-24 space-y-8">
          <div className="max-w-2xl mx-auto text-center space-y-2">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#0B6EFD]">
              Purpose &amp; Direction
            </p>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-[#0F172A] tracking-tight">
              Our Mission &amp; Vision
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto">
            {/* Mission */}
            <div className="rounded-3xl border border-[#D6E6FF] bg-white p-7 sm:p-9 space-y-4 shadow-[0_10px_30px_rgba(11,110,253,0.06)]">
              <div className="w-12 h-12 rounded-2xl bg-[#EBF3FF] text-[#0B6EFD] flex items-center justify-center">
                <Target className="w-6 h-6" />
              </div>
              <h3 className="text-2xl font-bold text-[#0F172A]">Our Mission</h3>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                To simplify everyday preschool, school, and college administration through clear software that saves staff time, keeps institutional records accurate, and strengthens parent-educator communication.
              </p>
            </div>

            {/* Vision */}
            <div className="rounded-3xl border border-[#D6E6FF] bg-white p-7 sm:p-9 space-y-4 shadow-[0_10px_30px_rgba(11,110,253,0.06)]">
              <div className="w-12 h-12 rounded-2xl bg-amber-50 text-amber-600 flex items-center justify-center border border-amber-200/80">
                <Compass className="w-6 h-6" />
              </div>
              <h3 className="text-2xl font-bold text-[#0F172A]">Our Vision</h3>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                To empower educational institutions at every stage with dependable, accessible digital systems—helping educators spend less time on paperwork and more time supporting student growth.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 4. OUR CAPABILITIES */}
      <section className="py-12 lg:py-16 bg-white border-b border-slate-100">
        <div className="w-full px-6 sm:px-12 lg:px-24 space-y-10">
          <div className="max-w-2xl mx-auto text-center space-y-2.5">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#0B6EFD]">
              Our Capabilities
            </p>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-[#0F172A] tracking-tight">
              What Qodo Delivers
            </h2>
            <p className="text-sm sm:text-base text-slate-600">
              Practical capabilities built to support daily academic and administrative work.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {CAPABILITIES.map((cap) => {
              const Icon = cap.icon;
              return (
                <article
                  key={cap.title}
                  className="rounded-3xl border border-slate-200/90 bg-white p-7 space-y-3.5 shadow-[0_6px_22px_rgba(15,23,42,0.03)] hover:border-[#0B6EFD]/40 hover:shadow-[0_14px_34px_rgba(11,110,253,0.09)] transition-all"
                >
                  <div className="w-11 h-11 rounded-2xl bg-[#EBF3FF] text-[#0B6EFD] flex items-center justify-center">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="text-lg font-bold text-[#0F172A]">
                    {cap.title}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {cap.description}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. WHY CHOOSE QODO? */}
      <section className="py-12 lg:py-16 bg-[#F5F9FF] border-b border-blue-100/80">
        <div className="w-full px-6 sm:px-12 lg:px-24 space-y-10">
          <div className="max-w-2xl mx-auto text-center space-y-2.5">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#0B6EFD]">
              Why Choose Qodo?
            </p>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-[#0F172A] tracking-tight">
              Designed for Smooth Adoption
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto">
            {DIFFERENTIATORS.map((item) => (
              <div
                key={item.title}
                className="rounded-2xl border border-[#D6E6FF] bg-white p-6 sm:p-7 flex items-start gap-4 shadow-[0_6px_20px_rgba(15,23,42,0.03)]"
              >
                <CheckCircle2 className="w-6 h-6 text-[#0B6EFD] shrink-0 mt-0.5" />
                <div className="space-y-1.5">
                  <h3 className="text-lg font-bold text-[#0F172A]">
                    {item.title}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. CALL TO ACTION */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#071A3D] via-[#0A2F6E] to-[#0B6EFD] py-14 sm:py-18 text-center text-white">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-20 right-1/4 w-72 h-72 rounded-full opacity-25 blur-3xl"
          style={{
            background: "radial-gradient(circle, #FBBF24 0%, transparent 70%)",
          }}
        />
        <div className="relative z-10 w-full px-6 sm:px-12 lg:px-24">
          <div className="max-w-2xl mx-auto space-y-6">
            <h2 className="text-3xl sm:text-4xl font-extrabold leading-tight tracking-tight">
              Let&apos;s Simplify Education Management Together.
            </h2>
            <p className="text-sm sm:text-base text-blue-100 leading-relaxed">
              Connect with {COMPANY.parentCompany} to see how Qodo fits your preschool, school, or college.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4 pt-1">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#FBBF24] hover:bg-[#F59E0B] text-slate-950 text-sm sm:text-base font-bold shadow-[0_10px_28px_rgba(251,191,36,0.3)] transition-all"
              >
                <span>Book a Demo</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center justify-center px-7 py-3.5 rounded-full border border-white/35 hover:bg-white/10 text-white text-sm sm:text-base font-semibold transition-colors"
              >
                Contact Us
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
