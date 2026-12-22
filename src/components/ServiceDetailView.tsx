import Link from "next/link";
import { ArrowRight, Layers, ShieldCheck, SlidersHorizontal, Sparkles, Zap } from "lucide-react";
import type { ServicePageContent } from "@/data/servicePages";
import { GsapSectionTextAnimator } from "@/components/GsapSectionTextAnimator";
import { ServiceCoreFeaturesSection } from "@/components/ServiceCoreFeaturesSection";
import { ServiceChallengesSection } from "@/components/ServiceChallengesSection";
import { VideoCtaBanner } from "@/components/VideoCtaBanner";

const SOLUTION_ICONS = [Layers, Zap, ShieldCheck, SlidersHorizontal];

interface ServiceDetailViewProps {
  content: ServicePageContent;
}

export function ServiceDetailView({ content }: ServiceDetailViewProps) {
  return (
    <GsapSectionTextAnimator>
      <div className="bg-white text-slate-900">
        {/* 1. DEDICATED SERVICE HERO SECTION */}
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
              {/* Left Column: Breadcrumb, Badge, Headline, Description, CTAs */}
              <div className="lg:col-span-6 space-y-5">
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

                <div>
                  <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#EBF3FF] border border-[#D6E6FF] text-[#0B6EFD] text-xs sm:text-sm font-semibold">
                    <Sparkles className="w-4 h-4 shrink-0" />
                    <span>{content.heroBadge}</span>
                  </div>
                </div>

                <h1 className="text-[28px] sm:text-5xl lg:text-[50px] font-extrabold text-[#0F172A] leading-[1.12] tracking-tight">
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

                <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-xl">
                  {content.heroDescription}
                </p>

                <div className="flex flex-wrap items-center gap-4 pt-2">
                  <Link
                    href={`/contact?institution=${encodeURIComponent(content.queryPlan)}`}
                    className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#0B6EFD] hover:bg-[#0856CC] text-white text-sm sm:text-base font-semibold shadow-[0_10px_24px_rgba(11,110,253,0.24)] transition-all"
                  >
                    <span>Book a Demo</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                  <a
                    href="#highlights"
                    className="inline-flex items-center justify-center px-7 py-3.5 rounded-full border border-slate-300 hover:border-[#0B6EFD] bg-white text-slate-800 hover:text-[#0B6EFD] text-sm sm:text-base font-semibold transition-colors"
                  >
                    Explore Highlights
                  </a>
                </div>
              </div>

              {/* Right Column: Hero Mockup Visual matching Qodo Subpage Heroes */}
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
                    src={content.heroProductImage}
                    alt={content.heroProductAlt}
                    className="relative z-10 w-full h-auto object-contain"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 2. KEY PILLARS & INSTITUTION SHOWCASE */}
        <section
          id="highlights"
          className="py-14 lg:py-18 bg-white border-b border-slate-100 scroll-mt-24"
        >
          <div className="w-full px-6 sm:px-12 lg:px-24">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-10 items-center">
              {/* Left 3 Pillars */}
              <div className="lg:col-span-6 space-y-5">
                {content.pillars.map((pillar, idx) => (
                  <div
                    key={pillar.title}
                    className="rounded-2xl border border-[#D6E6FF] bg-[#F5F9FF]/60 p-5 sm:p-6 shadow-[0_10px_28px_rgba(11,110,253,0.05)] space-y-1.5"
                  >
                    <div className="flex items-center gap-2.5">
                      <span className="text-xs font-bold text-[#0B6EFD] bg-white border border-[#D6E6FF] px-2.5 py-0.5 rounded-full">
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
                <div className="rounded-2xl border border-[#D6E6FF] bg-[#F5F9FF]/60 p-3 sm:p-4 shadow-[0_12px_32px_rgba(15,23,42,0.05)] flex items-center gap-4">
                  <img
                    src={content.heroShowcaseImage}
                    alt={content.heroShowcaseAlt}
                    className="w-24 sm:w-28 h-20 object-contain rounded-xl bg-white p-1 shrink-0 border border-slate-200/70"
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

        {/* 3. OVERVIEW SECTION */}
        <section className="py-14 lg:py-18 bg-[#F5F9FF] border-b border-blue-100/80">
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

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2 border-t border-blue-100">
                  {content.quickSpecs.map((spec) => (
                    <div
                      key={spec.label}
                      className="rounded-2xl bg-white border border-[#D6E6FF] px-5 py-4"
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

        {/* 4. POWERFUL FEATURES SECTION */}
        <ServiceCoreFeaturesSection
          heading={content.featuresHeading}
          intro={content.featuresIntro}
          features={content.features}
        />

        {/* 5. PROBLEM SECTION (Carousel inside Bold Blue Rounded Frame) */}
        <ServiceChallengesSection
          headingTop={content.challengeHeadingTop}
          headingAccent={content.challengeHeadingAccent}
          intro={content.problemIntro}
          problems={content.problems}
        />

        {/* 6. SOLUTION SECTION (Open Ended Fading Border Cards + Watermark Header) */}
        <section className="relative overflow-hidden py-16 lg:py-24 bg-white">
          {/* Subtle Top Right Warm Golden Glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-16 right-0 w-[380px] h-[300px] rounded-full opacity-45 blur-3xl"
            style={{
              background:
                "radial-gradient(circle, rgba(253, 224, 118, 0.45) 0%, rgba(255, 255, 255, 0) 70%)",
            }}
          />

          <div className="relative z-10 w-full px-6 sm:px-12 lg:px-24">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
              {/* Left Column: Watermark Typography + Two Tone Heading */}
              <div className="lg:col-span-5 relative py-6 space-y-4">
                <span
                  aria-hidden="true"
                  className="pointer-events-none select-none block lg:absolute lg:left-0 lg:top-1/2 lg:-translate-y-1/2 text-[52px] sm:text-[72px] xl:text-[84px] font-black uppercase tracking-[0.14em] text-slate-100 leading-none"
                >
                  Solution
                </span>

                <div className="relative z-10 space-y-3">
                  <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#0B6EFD]">
                    Qodo Solution
                  </p>
                  <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-extrabold leading-[1.14] tracking-tight">
                    {content.solutionHeadingLines.map((line, i) => {
                      const isLast = i === content.solutionHeadingLines.length - 1;
                      return (
                        <span
                          key={line}
                          className={`block ${
                            isLast ? "text-[#0B6EFD]" : "text-[#0F172A]"
                          }`}
                        >
                          {line}
                        </span>
                      );
                    })}
                  </h2>
                  <p className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-md pt-1">
                    {content.solutionIntro}
                  </p>
                </div>
              </div>

              {/* Right Column: Stacked Fading Border Solution Cards */}
              <div className="lg:col-span-7 space-y-5 sm:space-y-6">
                {content.solutions.map((sol, idx) => {
                  const Icon = SOLUTION_ICONS[idx % SOLUTION_ICONS.length];
                  return (
                    <div
                      key={sol.title}
                      className="group p-[1px] rounded-2xl bg-gradient-to-r from-slate-200/95 via-slate-200/45 to-transparent hover:from-[#0B6EFD]/55 hover:via-[#0B6EFD]/20 transition-all duration-300"
                    >
                      <article className="rounded-[15px] bg-white px-6 sm:px-8 py-6 space-y-2.5">
                        <div className="flex items-center gap-3.5">
                          <div className="w-10 h-10 rounded-full bg-[#EBF3FF] group-hover:bg-[#0B6EFD] text-[#0B6EFD] group-hover:text-white flex items-center justify-center shrink-0 transition-colors duration-300">
                            <Icon className="w-5 h-5" />
                          </div>
                          <h3 className="text-lg sm:text-xl font-bold text-[#0F172A] tracking-tight">
                            {sol.title}
                          </h3>
                          <span
                            aria-hidden="true"
                            className="hidden sm:block h-[2px] flex-1 max-w-[96px] rounded-full bg-gradient-to-r from-[#0B6EFD]/75 to-transparent"
                          />
                        </div>

                        <p className="text-sm sm:text-[15px] text-slate-600 leading-relaxed max-w-xl pl-0 sm:pl-[54px]">
                          {sol.description}
                        </p>
                      </article>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* 7. VIDEO CTA BANNER */}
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
