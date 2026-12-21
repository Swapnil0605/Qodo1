import Link from "next/link";
import { ArrowRight, CheckCircle2, Layers } from "lucide-react";
import type { ServicePageContent } from "@/data/servicePages";
import { GsapSectionTextAnimator } from "@/components/GsapSectionTextAnimator";
import { VideoCtaBanner } from "@/components/VideoCtaBanner";

interface ServiceDetailViewProps {
  content: ServicePageContent;
}

export function ServiceDetailView({ content }: ServiceDetailViewProps) {
  return (
    <GsapSectionTextAnimator>
      <div className="bg-white text-slate-900">
        {/* 1. SERVICE HERO + 3 PILLARS + VISUAL SHOWCASE */}
        <section className="relative overflow-hidden bg-[#F5F9FF] pt-28 pb-14 lg:pt-32 lg:pb-18 border-b border-blue-100/80">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 right-0 w-[540px] h-[360px] rounded-full opacity-55 blur-3xl"
            style={{
              background:
                "radial-gradient(circle, rgba(191, 219, 254, 0.8) 0%, rgba(255, 255, 255, 0) 70%)",
            }}
          />

          <div className="relative z-10 w-full px-6 sm:px-12 lg:px-24 space-y-10">
            {/* Breadcrumb + Short Heading */}
            <div className="max-w-4xl space-y-4">
              <nav
                aria-label="Breadcrumb"
                className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-slate-500"
              >
                <Link href="/" className="hover:text-[#0B6EFD] transition-colors">
                  Home
                </Link>
                <span>/</span>
                <Link href="/services" className="hover:text-[#0B6EFD] transition-colors">
                  Services
                </Link>
                <span>/</span>
                <span className="text-[#0B6EFD]">{content.shortTitle}</span>
              </nav>

              <h1 className="text-3xl sm:text-5xl lg:text-[52px] font-extrabold text-[#0F172A] leading-[1.12] tracking-tight">
                {content.heroTitleLine1}
                <br />
                <span className="relative inline-block text-[#0B6EFD] pb-2">
                  {content.heroTitleHighlight}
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
            </div>

            {/* 2-Column Top Grid matching qirotec.com/qodo.html */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-10 items-center">
              {/* Left 3 Pillars */}
              <div className="lg:col-span-6 space-y-5">
                {content.pillars.map((pillar, idx) => (
                  <div
                    key={pillar.title}
                    className="rounded-2xl border border-[#D6E6FF] bg-white/95 p-5 sm:p-6 shadow-[0_10px_28px_rgba(11,110,253,0.06)] space-y-1.5"
                  >
                    <div className="flex items-center gap-2.5">
                      <span className="text-xs font-bold text-[#0B6EFD] bg-[#EBF3FF] px-2.5 py-0.5 rounded-full">
                        0{idx + 1}
                      </span>
                      <h2 className="text-lg sm:text-xl font-bold text-[#0F172A]">
                        {pillar.title}
                      </h2>
                    </div>
                    <p className="text-sm text-slate-600 leading-relaxed">
                      {pillar.description}
                    </p>
                  </div>
                ))}
              </div>

              {/* Right Institutional Image + Product Screen Preview */}
              <div className="lg:col-span-6 space-y-4">
                <div className="relative rounded-3xl overflow-hidden border border-[#D6E6FF] bg-white shadow-[0_22px_54px_rgba(11,110,253,0.12)]">
                  <img
                    src={content.heroImage}
                    alt={content.heroImageAlt}
                    className="w-full h-72 sm:h-[360px] object-cover object-center"
                  />
                </div>
                <div className="rounded-2xl border border-[#D6E6FF] bg-white p-3 sm:p-4 shadow-[0_12px_32px_rgba(15,23,42,0.06)] flex items-center gap-4">
                  <img
                    src={content.heroShowcaseImage}
                    alt={content.heroShowcaseAlt}
                    className="w-24 sm:w-28 h-20 object-contain rounded-xl bg-[#F5F9FF] p-1 shrink-0"
                  />
                  <div className="space-y-1">
                    <span className="inline-block text-[11px] font-bold uppercase tracking-wider text-[#0B6EFD]">
                      Ready Made &amp; Customised
                    </span>
                    <p className="text-xs sm:text-sm font-semibold text-[#0F172A]">
                      Use standard templates right away or customise workflows for your campus.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 2. OVERVIEW SECTION */}
        <section className="py-14 lg:py-18 bg-white border-b border-slate-100">
          <div className="w-full px-6 sm:px-12 lg:px-24">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
              <div className="lg:col-span-4 space-y-3">
                <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-[#0B6EFD]">
                  <Layers className="w-4 h-4" />
                  <span>Overview</span>
                </div>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0F172A] tracking-tight">
                  Built for {content.shortTitle}
                </h2>
              </div>

              <div className="lg:col-span-8 space-y-6">
                <div className="space-y-4">
                  {content.overviewParagraphs.map((para) => (
                    <p
                      key={para}
                      className="text-base sm:text-lg text-slate-600 leading-relaxed"
                    >
                      {para}
                    </p>
                  ))}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2 border-t border-slate-100">
                  {content.quickSpecs.map((spec) => (
                    <div
                      key={spec.label}
                      className="rounded-2xl bg-[#F5F9FF] border border-[#D6E6FF] px-5 py-4"
                    >
                      <span className="block text-xs font-bold uppercase tracking-wider text-[#0B6EFD]">
                        {spec.label}
                      </span>
                      <p className="mt-1 text-base font-bold text-[#0F172A]">
                        {spec.value}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 3. POWERFUL FEATURES SECTION */}
        <section className="py-14 lg:py-18 bg-[#F5F9FF] border-b border-blue-100/80">
          <div className="w-full px-6 sm:px-12 lg:px-24">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
              <div className="lg:col-span-4 space-y-3">
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#0B6EFD]">
                  Core Features
                </p>
                <h2 className="text-2xl sm:text-4xl font-extrabold text-[#0F172A] leading-[1.15] tracking-tight">
                  {content.featuresHeading}
                </h2>
              </div>

              <div className="lg:col-span-8 space-y-8">
                <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
                  {content.featuresIntro}
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  {content.features.map((feat) => (
                    <article
                      key={feat.title}
                      className="rounded-2xl border border-[#D6E6FF] bg-white p-6 space-y-2 shadow-[0_8px_24px_rgba(11,110,253,0.05)]"
                    >
                      <h3 className="text-lg font-bold text-[#0F172A]">
                        {feat.title}
                      </h3>
                      <p className="text-sm text-slate-600 leading-relaxed">
                        {feat.description}
                      </p>
                    </article>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 4. PROBLEM SECTION */}
        <section className="py-14 lg:py-18 bg-white border-b border-slate-100">
          <div className="w-full px-6 sm:px-12 lg:px-24">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
              <div className="lg:col-span-4 space-y-3">
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#0B6EFD]">
                  The Challenge
                </p>
                <h2 className="text-2xl sm:text-4xl font-extrabold text-[#0F172A] leading-[1.15] tracking-tight">
                  {content.problemHeadingLines.map((line, i) => (
                    <span key={line} className="block">
                      {line}
                      {i < content.problemHeadingLines.length - 1 ? " " : ""}
                    </span>
                  ))}
                </h2>
              </div>

              <div className="lg:col-span-8 space-y-8">
                <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
                  {content.problemIntro}
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  {content.problems.map((prob) => (
                    <article
                      key={prob.title}
                      className="rounded-2xl border border-slate-200/90 bg-slate-50/70 p-6 space-y-2"
                    >
                      <h3 className="text-lg font-bold text-[#0F172A]">
                        {prob.title}
                      </h3>
                      <p className="text-sm text-slate-600 leading-relaxed">
                        {prob.description}
                      </p>
                    </article>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 5. SOLUTION SECTION */}
        <section className="py-14 lg:py-18 bg-[#F5F9FF]">
          <div className="w-full px-6 sm:px-12 lg:px-24">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
              <div className="lg:col-span-4 space-y-3">
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#0B6EFD]">
                  Qodo Solution
                </p>
                <h2 className="text-2xl sm:text-4xl font-extrabold text-[#0F172A] leading-[1.15] tracking-tight">
                  {content.solutionHeadingLines.map((line) => (
                    <span key={line} className="block">
                      {line}
                    </span>
                  ))}
                </h2>
              </div>

              <div className="lg:col-span-8 space-y-8">
                <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
                  {content.solutionIntro}
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  {content.solutions.map((sol) => (
                    <article
                      key={sol.title}
                      className="rounded-2xl border border-[#D6E6FF] bg-white p-6 space-y-2 shadow-[0_10px_28px_rgba(11,110,253,0.06)]"
                    >
                      <div className="flex items-center gap-2">
                        <CheckCircle2 className="w-5 h-5 text-[#0B6EFD] shrink-0" />
                        <h3 className="text-lg font-bold text-[#0F172A]">
                          {sol.title}
                        </h3>
                      </div>
                      <p className="text-sm text-slate-600 leading-relaxed">
                        {sol.description}
                      </p>
                    </article>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 6. VIDEO CTA BANNER */}
        <VideoCtaBanner
          headline={content.ctaHeadline}
          description={content.ctaDescription}
        >
          <Link
            href={`/contact?institution=${encodeURIComponent(content.queryPlan)}`}
            className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-[#FBBF24] hover:bg-[#F59E0B] text-slate-950 text-sm sm:text-base font-bold shadow-[0_10px_28px_rgba(251,191,36,0.35)] transition-all"
          >
            <span>Book a Demo</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
          <Link
            href="/services"
            className="inline-flex items-center justify-center px-7 py-3.5 rounded-full border border-white/35 hover:bg-white/10 text-white text-sm sm:text-base font-semibold transition-colors"
          >
            All Services
          </Link>
        </VideoCtaBanner>
      </div>
    </GsapSectionTextAnimator>
  );
}
