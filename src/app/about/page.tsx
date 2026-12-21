import type { Metadata } from "next";
import Link from "next/link";
import {
  Building2,
  Layers,
  SlidersHorizontal,
  Workflow,
  Headphones,
  ArrowRight,
} from "lucide-react";
import { COMPANY } from "@/data/qodo";
import { MissionVisionSection } from "@/components/MissionVisionSection";
import { CapabilitiesOrbitalSection } from "@/components/CapabilitiesOrbitalSection";
import { VideoCtaBanner } from "@/components/VideoCtaBanner";
import { GsapSectionTextAnimator } from "@/components/GsapSectionTextAnimator";

export const metadata: Metadata = {
  title: `About Us | ${COMPANY.brandName}`,
  description:
    "Learn about Qodo by Qiro Tech Innovation Pvt. Ltd., making education management simpler and smarter for preschools, K12 schools and colleges.",
};

const DIFFERENTIATORS = [
  {
    number: "01",
    title: "Flexible Setup",
    description:
      "Adapts cleanly whether you run a preschool, a K12 school, a college or multiple campus branches.",
    icon: Layers,
  },
  {
    number: "02",
    title: "Customised Configuration",
    description:
      "We configure your batches, courses, fee structures and staff permissions before your team goes live.",
    icon: SlidersHorizontal,
  },
  {
    number: "03",
    title: "Practical Workflows",
    description:
      "Built around real daily tasks including attendance, fee receipts, student notes and certificates so staff adopt it quickly.",
    icon: Workflow,
  },
  {
    number: "04",
    title: "Dedicated Support",
    description:
      "Guided roster migration, hands on staff training and responsive support from our team in Pune.",
    icon: Headphones,
  },
];

export default function AboutPage() {
  return (
    <GsapSectionTextAnimator>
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
                Qodo is a cloud education management platform by {COMPANY.parentCompany}, built to help preschools, schools and colleges manage daily operations with clarity.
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
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-6">
              <div className="rounded-3xl overflow-hidden border border-[#D6E6FF] bg-[#F5F9FF] shadow-[0_18px_46px_rgba(11,110,253,0.10)]">
                <img
                  src="/media/images/about%20us%20section%20image.png"
                  alt="Qodo team collaborating on campus management workflows"
                  className="w-full h-80 sm:h-[420px] object-cover object-center"
                />
              </div>
            </div>

            <div className="lg:col-span-6 space-y-4">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#0B6EFD]">
                Who We Are
              </p>
              <h2 className="text-2xl sm:text-4xl font-extrabold text-[#0F172A] tracking-tight">
                Built for Real Campus Operations
              </h2>
              <p className="text-base sm:text-lg text-slate-600 leading-relaxed pt-1">
                Qodo is an education management platform developed by Qiro Tech Innovation Pvt. Ltd. We serve preschools, daycares, K12 schools, colleges and multi branch educational groups. Managing an institution often involves scattered registers, manual fee tracking and slow parent communication. Qodo solves this by bringing admissions, student directories, attendance, fee schedules, academics, digital certificates and mobile communication into one cloud system. Our focus is replacing everyday paperwork with clear, dependable workflows for administrators, teachers and families.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. OUR MISSION & VISION (Scroll-animated staggered pill layout) */}
      <MissionVisionSection />

      {/* 4. OUR CAPABILITIES */}
      <CapabilitiesOrbitalSection />

      {/* 5. WHY CHOOSE QODO? */}
      <section className="relative overflow-hidden py-16 lg:py-24 border-b border-blue-100/80">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-cover bg-center bg-no-repeat bg-fixed"
          style={{
            backgroundImage: "url('/media/images/Why%20Choose%20Qodo.png')",
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-white/55 via-white/20 to-transparent"
        />

        <div className="relative z-10 w-full px-6 sm:px-12 lg:px-24 space-y-12">
          <div className="max-w-3xl mx-auto text-center space-y-3">
            <div className="inline-flex items-center justify-center gap-3 text-xs font-bold uppercase tracking-[0.2em] text-[#0B6EFD]">
              <span aria-hidden="true" className="w-7 h-[2px] bg-[#0B6EFD] rounded-full" />
              <span>Why Choose Qodo</span>
              <span aria-hidden="true" className="w-7 h-[2px] bg-[#0B6EFD] rounded-full" />
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-[2.65rem] font-extrabold text-[#0F172A] tracking-tight leading-tight drop-shadow-[0_1px_12px_rgba(255,255,255,0.85)]">
              Flexible by Design.{" "}
              <span className="text-[#0B6EFD]">Built for Adoption.</span>
            </h2>

            <p className="text-sm sm:text-base font-medium text-slate-800 max-w-2xl mx-auto leading-relaxed drop-shadow-[0_1px_8px_rgba(255,255,255,0.9)]">
              Institution specific configuration, practical everyday workflows and dependable onboarding for campuses across India.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-6">
            {DIFFERENTIATORS.map((item) => {
              const Icon = item.icon;
              return (
                <article
                  key={item.number}
                  className="rounded-2xl border border-white/90 bg-white/78 backdrop-blur-md px-6 py-8 text-center flex flex-col items-center shadow-[0_12px_32px_rgba(15,23,42,0.06)] hover:bg-white/92 hover:-translate-y-1 hover:shadow-[0_18px_40px_rgba(11,110,253,0.12)] transition-all duration-300"
                >
                  <span className="text-xs font-semibold tracking-widest text-slate-400">
                    {item.number}
                  </span>

                  <div className="mt-3 mb-5 w-12 h-12 rounded-full bg-white border border-[#D6E6FF] shadow-[0_6px_16px_rgba(15,23,42,0.08)] text-[#0B6EFD] flex items-center justify-center">
                    <Icon className="w-5 h-5" />
                  </div>

                  <h3 className="text-lg font-bold text-[#0F172A] mb-2.5">
                    {item.title}
                  </h3>

                  <p className="text-sm text-slate-600 leading-relaxed">
                    {item.description}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 6. CALL TO ACTION */}
      <VideoCtaBanner
        headline="Let's Simplify Education Management Together."
        description={`Connect with ${COMPANY.parentCompany} to see how Qodo fits your preschool, school, or college.`}
      >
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
      </VideoCtaBanner>
      </div>
    </GsapSectionTextAnimator>
  );
}
