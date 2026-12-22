import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Layers } from "lucide-react";
import { COMPANY } from "@/data/qodo";
import {
  ProductInteractiveShowcase,
  SaasPricingSection,
} from "@/components/ProductClientSections";
import { VideoCtaBanner } from "@/components/VideoCtaBanner";

export const metadata: Metadata = {
  title: `Product & SaaS Pricing | ${COMPANY.brandName}`,
  description:
    "Explore Qodo's cloud SaaS education management software, mobile app screens and flexible subscription plans for preschools, K12 schools and colleges.",
};

export default function ProductPage() {
  return (
    <div className="bg-white text-slate-900">
      {/* 1. PRODUCT HERO */}
      <section className="relative overflow-hidden bg-[#F5F9FF] pt-28 pb-14 lg:pt-32 lg:pb-16 border-b border-blue-100/80">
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
                <Layers className="w-4 h-4 shrink-0" />
                <span>Qodo Cloud SaaS Product</span>
              </div>

              <h1 className="text-3xl sm:text-5xl font-extrabold text-[#0F172A] leading-[1.12] tracking-tight">
                One Cloud Platform.{" "}
                <span className="relative inline-block text-[#0B6EFD] pb-2">
                  Flexible SaaS Plans.
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 320 16"
                    preserveAspectRatio="none"
                    className="absolute left-0 bottom-0 w-full h-2.5"
                  >
                    <path
                      d="M4,11 Q160,2 316,9 Q160,11 4,14 Z"
                      fill="#FBBF24"
                    />
                  </svg>
                </span>
              </h1>

              <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-xl">
                Cloud hosted education management software with dedicated web and mobile portals tailored to your preschool, K12 school or college.
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <a
                  href="#pricing"
                  className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#0B6EFD] hover:bg-[#0856CC] text-white text-sm sm:text-base font-semibold shadow-[0_10px_24px_rgba(11,110,253,0.24)] transition-all"
                >
                  <span>View SaaS Pricing</span>
                  <ArrowRight className="w-4 h-4" />
                </a>
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center px-7 py-3.5 rounded-full border border-slate-300 hover:border-[#0B6EFD] bg-white text-slate-800 hover:text-[#0B6EFD] text-sm sm:text-base font-semibold transition-colors"
                >
                  Book a Demo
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
                  src="/media/images/hero4%20(3).png"
                  alt="Qodo SaaS Platform Configuration on Laptop and Mobile"
                  className="relative z-10 w-full h-auto object-contain"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. QODO SAAS PRODUCT PRICING */}
      <SaasPricingSection />

      {/* 4. INTERACTIVE MOBILE APP SCREEN TOUR */}
      <section className="py-12 lg:py-16 bg-white">
        <div className="w-full px-6 sm:px-12 lg:px-24 space-y-10">
          <div className="max-w-2xl space-y-2.5">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#0B6EFD]">
              Inside the App
            </p>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-[#0F172A] tracking-tight">
              Explore Qodo Mobile Workflows
            </h2>
            <p className="text-sm sm:text-base text-slate-600">
              Tap any workflow on the left to preview the actual Qodo mobile screen.
            </p>
          </div>

          <ProductInteractiveShowcase />
        </div>
      </section>

      {/* 5. BOTTOM CTA */}
      <VideoCtaBanner
        headline="Ready for a Tailored SaaS Quote?"
        description="Tell us about your student strength and campus branches and our team will share a transparent subscription plan."
      >
        <Link
          href="/contact"
          className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-[#FBBF24] hover:bg-[#F59E0B] text-slate-950 text-sm sm:text-base font-bold shadow-[0_10px_28px_rgba(251,191,36,0.3)] transition-all"
        >
          <span>Request Custom Pricing</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
      </VideoCtaBanner>
    </div>
  );
}
