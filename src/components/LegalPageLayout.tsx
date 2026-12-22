import Link from "next/link";
import { ArrowRight, Mail, MapPin, Phone, Clock, ShieldCheck, FileText } from "lucide-react";
import { COMPANY } from "@/data/qodo";
import { VideoCtaBanner } from "@/components/VideoCtaBanner";

export interface LegalSection {
  id: string;
  number: string;
  title: string;
  paragraphs: string[];
  bullets?: string[];
}

interface LegalPageLayoutProps {
  badgeLabel: string;
  badgeIcon: "privacy" | "terms";
  title: string;
  subtitle: string;
  lastUpdated: string;
  sections: LegalSection[];
  alternateLink: {
    label: string;
    href: string;
  };
}

export function LegalPageLayout({
  badgeLabel,
  badgeIcon,
  title,
  subtitle,
  lastUpdated,
  sections,
  alternateLink,
}: LegalPageLayoutProps) {
  const BadgeIcon = badgeIcon === "privacy" ? ShieldCheck : FileText;

  return (
    <div className="bg-white text-slate-900">
      {/* 1. CLEAN LEGAL HERO HEADER */}
      <section className="relative overflow-hidden bg-[#F5F9FF] pt-28 pb-12 lg:pt-32 lg:pb-14 border-b border-blue-100/80">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-20 right-0 w-[480px] h-[320px] rounded-full opacity-55 blur-3xl"
          style={{
            background:
              "radial-gradient(circle, rgba(191, 219, 254, 0.8) 0%, rgba(255, 255, 255, 0) 70%)",
          }}
        />

        <div className="relative z-10 w-full px-6 sm:px-12 lg:px-24">
          <div className="max-w-3xl space-y-4">
            <nav
              aria-label="Breadcrumb"
              className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-slate-500"
            >
              <Link href="/" className="hover:text-[#0B6EFD] transition-colors">
                Home
              </Link>
              <span>/</span>
              <span className="text-[#0B6EFD]">{badgeLabel}</span>
            </nav>

            <div>
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#EBF3FF] border border-[#D6E6FF] text-[#0B6EFD] text-xs sm:text-sm font-semibold">
                <BadgeIcon className="w-4 h-4 shrink-0" />
                <span>Legal Policy</span>
              </div>
            </div>

            <h1 className="text-3xl sm:text-5xl font-extrabold text-[#0F172A] leading-[1.12] tracking-tight">
              <span className="relative inline-block pb-2.5">
                {title}
                <svg
                  aria-hidden="true"
                  viewBox="0 0 280 14"
                  preserveAspectRatio="none"
                  className="absolute left-0 bottom-0 w-full h-2.5"
                >
                  <path
                    d="M2,10 Q140,1 278,8 Q140,10 2,13 Z"
                    fill="#FBBF24"
                  />
                </svg>
              </span>
            </h1>

            <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-2xl">
              {subtitle}
            </p>

            <div className="pt-1 flex flex-wrap items-center gap-3 text-xs sm:text-sm text-slate-500 font-medium">
              <span className="px-3.5 py-1 rounded-full bg-white border border-[#D6E6FF] text-[#0B6EFD] font-semibold">
                {COMPANY.parentCompany}
              </span>
              <span>Last updated: {lastUpdated}</span>
            </div>
          </div>
        </div>
      </section>

      {/* 2. TWO COLUMN DOCUMENT BODY */}
      <section className="py-12 lg:py-16 bg-white">
        <div className="w-full px-6 sm:px-12 lg:px-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            {/* Left Sidebar: Quick Navigation + Support Info */}
            <aside className="lg:col-span-4 space-y-6 lg:sticky lg:top-28">
              <div className="rounded-2xl border border-[#D6E6FF] bg-[#F5F9FF]/75 p-5 sm:p-6 space-y-4">
                <h2 className="text-xs font-bold uppercase tracking-[0.18em] text-[#0B6EFD]">
                  On This Page
                </h2>
                <nav aria-label="Document sections" className="space-y-1.5">
                  {sections.map((sec) => (
                    <a
                      key={sec.id}
                      href={`#${sec.id}`}
                      className="flex items-start gap-2.5 py-1.5 px-2.5 rounded-lg text-sm font-medium text-slate-700 hover:bg-white hover:text-[#0B6EFD] transition-colors"
                    >
                      <span className="text-xs font-bold text-[#0B6EFD] pt-0.5 shrink-0">
                        {sec.number}
                      </span>
                      <span className="leading-snug">{sec.title}</span>
                    </a>
                  ))}
                </nav>
              </div>

              <div className="rounded-2xl border border-slate-200/90 bg-white p-5 sm:p-6 space-y-4 shadow-[0_6px_22px_rgba(15,23,42,0.03)]">
                <h2 className="text-sm font-bold text-[#0F172A]">
                  Legal &amp; Support Contact
                </h2>

                <div className="space-y-2.5 text-xs sm:text-sm text-slate-600">
                  <div className="flex items-center gap-2.5">
                    <Mail className="w-4 h-4 text-[#0B6EFD] shrink-0" />
                    <a
                      href={`mailto:${COMPANY.email}`}
                      className="font-semibold text-[#0F172A] hover:text-[#0B6EFD] transition-colors"
                    >
                      {COMPANY.email}
                    </a>
                  </div>

                  <div className="flex items-start gap-2.5">
                    <Phone className="w-4 h-4 text-[#0B6EFD] shrink-0 mt-0.5" />
                    <div className="space-y-0.5">
                      {COMPANY.phones.map((phone) => (
                        <a
                          key={phone}
                          href={`tel:${phone.replace(/\s+/g, "")}`}
                          className="block hover:text-[#0B6EFD] transition-colors"
                        >
                          {phone}
                        </a>
                      ))}
                    </div>
                  </div>

                  <div className="flex items-center gap-2.5">
                    <Clock className="w-4 h-4 text-[#FBBF24] shrink-0" />
                    <span>{COMPANY.hours}</span>
                  </div>

                  <div className="flex items-start gap-2.5 pt-1">
                    <MapPin className="w-4 h-4 text-[#0B6EFD] shrink-0 mt-0.5" />
                    <span className="text-xs leading-relaxed">
                      {COMPANY.address.full}
                    </span>
                  </div>
                </div>

                <div className="pt-3 border-t border-slate-100 flex items-center justify-between gap-2">
                  <Link
                    href={alternateLink.href}
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0B6EFD] hover:underline"
                  >
                    <span>Read {alternateLink.label}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            </aside>

            {/* Right Main Clauses */}
            <div className="lg:col-span-8 space-y-5">
              {sections.map((sec) => (
                <article
                  key={sec.id}
                  id={sec.id}
                  className="scroll-mt-28 rounded-2xl border border-slate-200/90 bg-white p-6 sm:p-8 shadow-[0_6px_22px_rgba(15,23,42,0.03)] space-y-4"
                >
                  <div className="flex items-center gap-3">
                    <span className="px-2.5 py-1 rounded-full bg-[#EBF3FF] text-[#0B6EFD] text-xs font-bold">
                      {sec.number}
                    </span>
                    <h2 className="text-lg sm:text-xl font-extrabold text-[#0F172A]">
                      {sec.title}
                    </h2>
                  </div>

                  <div className="space-y-3">
                    {sec.paragraphs.map((para) => (
                      <p
                        key={para}
                        className="text-sm sm:text-[15px] text-slate-600 leading-relaxed"
                      >
                        {para}
                      </p>
                    ))}
                  </div>

                  {sec.bullets && sec.bullets.length > 0 && (
                    <ul className="space-y-2 pt-1">
                      {sec.bullets.map((bullet) => (
                        <li
                          key={bullet}
                          className="flex items-start gap-2.5 text-sm text-slate-700 leading-relaxed"
                        >
                          <span className="mt-2 h-1.5 w-1.5 rounded-full bg-[#0B6EFD] shrink-0" />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 3. BOTTOM VIDEO CTA BANNER */}
      <VideoCtaBanner
        headline="Have Questions About Our Policies?"
        description={`Reach out to ${COMPANY.parentCompany} for any privacy, onboarding or compliance enquiry.`}
      >
        <Link
          href="/contact"
          className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-[#FBBF24] hover:bg-[#F59E0B] text-slate-950 text-sm sm:text-base font-bold shadow-[0_10px_28px_rgba(251,191,36,0.35)] transition-all"
        >
          <span>Contact Our Team</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
      </VideoCtaBanner>
    </div>
  );
}
