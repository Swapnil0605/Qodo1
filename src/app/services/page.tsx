import type { Metadata } from "next";
import Link from "next/link";
import {
  Baby,
  School,
  GraduationCap,
  SlidersHorizontal,
  Zap,
  CheckCircle2,
  ArrowRight,
  Workflow,
  Database,
  Plug,
  Headphones,
} from "lucide-react";
import { COMPANY } from "@/data/qodo";
import { VideoCtaBanner } from "@/components/VideoCtaBanner";

export const metadata: Metadata = {
  title: `Services | ${COMPANY.brandName}`,
  description:
    "Preschool/Daycare Management, School Management and College Management, available as a ready made cloud platform or tailored to your institution.",
};

interface ManagementService {
  id: string;
  href: string;
  number: string;
  title: string;
  tagline: string;
  description: string;
  image: string;
  imageAlt: string;
  objectPosition: string;
  icon: React.ComponentType<{ className?: string }>;
  readyMadePoint: string;
  customisedPoint: string;
  features: string[];
  queryTitle: string;
}

const MANAGEMENT_SERVICES: ManagementService[] = [
  {
    id: "preschool-management",
    href: "/services/preschool",
    number: "01",
    title: "Preschool / Daycare Management",
    tagline: "Playgroup, Nursery, LKG, UKG & Daycare",
    description:
      "Manage early childhood batches, daily routines, child behaviour notes, automated fee schedules and instant parent updates from one simple platform.",
    image: "/media/images/preschool-student.jpg",
    imageAlt: "Preschool and daycare management with Qodo",
    objectPosition: "object-[50%_38%]",
    icon: Baby,
    readyMadePoint:
      "Start immediately with pre built Playgroup to UKG batches, parent feeds and digital fee receipts.",
    customisedPoint:
      "Tailor daycare schedules, observation note categories, enquiry forms and fee cycles to match your center.",
    features: [
      "Playgroup, Nursery, LKG, UKG & Daycare batch setup",
      "Daily routines, health check ins & behaviour notes",
      "Instant child updates on the Parent App",
      "Automated fee schedules & digital receipts",
      "Enquiry tracking & digital admissions",
    ],
    queryTitle: "Preschool / Daycare Management",
  },
  {
    id: "school-management",
    href: "/services/school",
    number: "02",
    title: "School Management",
    tagline: "Primary, Middle & Senior Secondary (K12)",
    description:
      "Unify grade and section allocation, live student and staff attendance, daily homework, PTM scheduling, fee collection and digital certificates.",
    image: "/media/images/school-student.webp",
    imageAlt: "K12 school management with Qodo",
    objectPosition: "object-[50%_20%]",
    icon: School,
    readyMadePoint:
      "Go live quickly with standard grade and section mapping, attendance tracking, homework and fee collection.",
    customisedPoint:
      "Customise fee slabs, bonafide & leaving certificate templates, PTM slot rules and staff permissions.",
    features: [
      "Grade, section & class teacher allocation",
      "Live student and staff attendance tracking",
      "Homework, timetables & PTM slot scheduling",
      "Real time fee collection & due reminders",
      "Digital bonafide, offer & leaving certificates",
    ],
    queryTitle: "School Management",
  },
  {
    id: "college-management",
    href: "/services/college",
    number: "03",
    title: "College Management",
    tagline: "Undergraduate, Postgraduate & Professional Institutes",
    description:
      "Centralize academic departments, degree programmes, faculty timetables, searchable student records and course wise fee analytics.",
    image: "/media/images/college-student.png",
    imageAlt: "College management with Qodo",
    objectPosition: "object-[50%_30%]",
    icon: GraduationCap,
    readyMadePoint:
      "Launch fast with structured department directories, course batches and centralized student profiles.",
    customisedPoint:
      "Configure B.Tech, B.Sc, B.A., B.Com & MBA fee slabs, semester rules and multi department permissions.",
    features: [
      "Departments, degree programmes & semesters",
      "B.Tech, B.Sc, B.A., B.Com & MBA course setup",
      "Faculty coordination & timetable control",
      "Course wise fee slabs & pending analytics",
      "Centralized searchable student records",
    ],
    queryTitle: "College Management",
  },
];

const SUPPORT_SERVICES = [
  {
    title: "Campus Onboarding & Migration",
    desc: "We import existing student rosters, staff profiles, fee structures and schedules smoothly.",
    icon: Database,
  },
  {
    title: "Custom Configuration",
    desc: "Workflows, fee slabs and role permissions tailored to your preschool, school or college.",
    icon: SlidersHorizontal,
  },
  {
    title: "Seamless Integrations",
    desc: "Connect WhatsApp, Email, SMS alerts, digital payment workflows and report exports.",
    icon: Plug,
  },
  {
    title: "Training & Ongoing Support",
    desc: "Hands-on training for admins and teachers backed by responsive technical assistance.",
    icon: Headphones,
  },
];

export default function ServicesPage() {
  return (
    <div className="bg-white text-slate-900">
      {/* 1. SERVICES HERO */}
      <section className="relative overflow-hidden bg-[#F5F9FF] pt-28 pb-14 lg:pt-32 lg:pb-16 border-b border-blue-100/80">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-20 right-0 w-[480px] h-[340px] rounded-full opacity-55 blur-3xl"
          style={{
            background:
              "radial-gradient(circle, rgba(191, 219, 254, 0.8) 0%, rgba(255, 255, 255, 0) 70%)",
          }}
        />

        <div className="relative z-10 w-full px-6 sm:px-12 lg:px-24">
          <div className="max-w-3xl space-y-5">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#EBF3FF] border border-[#D6E6FF] text-[#0B6EFD] text-xs sm:text-sm font-semibold">
              <Workflow className="w-4 h-4 shrink-0" />
              <span>Our Services</span>
            </div>

            <h1 className="text-3xl sm:text-5xl font-extrabold text-[#0F172A] leading-[1.12] tracking-tight">
              Ready Made or Customised{" "}
              <span className="relative inline-block text-[#0B6EFD] pb-2">
                Management Services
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

            <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-2xl">
              Every Qodo management service for Preschools, Schools and Colleges can be used right out of the box as a ready made system or customised around your campus workflows.
            </p>

            {/* Quick Section Pills matching Navbar Dropdown */}
            <div className="flex flex-wrap gap-3 pt-2">
              {MANAGEMENT_SERVICES.map((srv) => (
                <a
                  key={srv.id}
                  href={`#${srv.id}`}
                  className="px-4 py-2 rounded-full bg-white border border-[#D6E6FF] hover:border-[#0B6EFD] text-xs sm:text-sm font-semibold text-[#0F172A] hover:text-[#0B6EFD] transition-colors shadow-xs"
                >
                  {srv.title}
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 2. COMMON PROMISE: READY-MADE OR CUSTOMISED */}
      <section className="py-12 lg:py-16 bg-white border-b border-slate-100">
        <div className="w-full px-6 sm:px-12 lg:px-24">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto">
            <div className="rounded-3xl border border-slate-200/90 bg-[#F5F9FF] p-7 space-y-3">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-[#D6E6FF] text-[#0B6EFD] text-xs font-bold">
                <Zap className="w-3.5 h-3.5" />
                <span>Ready Made Version</span>
              </div>
              <h2 className="text-xl font-bold text-[#0F172A]">
                Start Fast With Pre Built Workflows
              </h2>
              <p className="text-sm text-slate-600 leading-relaxed">
                Want to launch quickly without extra setup? Activate Qodo&apos;s ready to use admissions, attendance, fee receipts, academics and parent apps immediately.
              </p>
            </div>

            <div className="rounded-3xl border border-[#0B6EFD]/30 bg-white p-7 space-y-3 shadow-[0_12px_32px_rgba(11,110,253,0.08)]">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FBBF24] text-slate-950 text-xs font-bold">
                <SlidersHorizontal className="w-3.5 h-3.5" />
                <span>Customised Service</span>
              </div>
              <h2 className="text-xl font-bold text-[#0F172A]">
                Tailored to Your Exact Institution
              </h2>
              <p className="text-sm text-slate-600 leading-relaxed">
                Need specific rules? Our team customises fee slabs, class or department structures, certificate templates, integrations and role permissions for your campus.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. THE THREE MANAGEMENT SERVICES */}
      <section className="py-12 lg:py-16 bg-[#F5F9FF] border-b border-blue-100/80">
        <div className="w-full px-6 sm:px-12 lg:px-24 space-y-10">
          {MANAGEMENT_SERVICES.map((srv, idx) => {
            const Icon = srv.icon;
            const reversed = idx % 2 === 1;
            return (
              <article
                key={srv.id}
                id={srv.id}
                className="rounded-3xl border border-[#D6E6FF] bg-white overflow-hidden shadow-[0_14px_40px_rgba(11,110,253,0.07)] grid grid-cols-1 lg:grid-cols-12 scroll-mt-28"
              >
                {/* Photo Column */}
                <div
                  className={`lg:col-span-5 relative min-h-[280px] lg:min-h-[440px] bg-slate-100 ${
                    reversed ? "lg:order-2" : ""
                  }`}
                >
                  <img
                    src={srv.image}
                    alt={srv.imageAlt}
                    className={`absolute inset-0 w-full h-full object-cover ${srv.objectPosition}`}
                  />
                </div>

                {/* Details Column */}
                <div
                  className={`lg:col-span-7 p-7 sm:p-10 space-y-6 flex flex-col justify-between ${
                    reversed ? "lg:order-1" : ""
                  }`}
                >
                  <div className="space-y-4">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#EBF3FF] text-[#0B6EFD] text-xs font-bold">
                        <Icon className="w-3.5 h-3.5" />
                        <span>
                          {srv.number} • {srv.tagline}
                        </span>
                      </span>
                      <span className="px-3 py-1 rounded-full bg-amber-50 border border-amber-200 text-amber-800 text-xs font-semibold">
                        Ready Made + Customised
                      </span>
                    </div>

                    <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0F172A]">
                      {srv.title}
                    </h2>

                    <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                      {srv.description}
                    </p>

                    {/* Ready Made vs Customised Box */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                      <div className="rounded-2xl bg-[#F5F9FF] border border-[#D6E6FF] p-3.5 space-y-1">
                        <div className="text-xs font-bold text-[#0B6EFD]">
                          Ready Made Option
                        </div>
                        <p className="text-xs text-slate-600 leading-relaxed">
                          {srv.readyMadePoint}
                        </p>
                      </div>
                      <div className="rounded-2xl bg-amber-50/70 border border-amber-200/80 p-3.5 space-y-1">
                        <div className="text-xs font-bold text-amber-800">
                          Customised Option
                        </div>
                        <p className="text-xs text-slate-700 leading-relaxed">
                          {srv.customisedPoint}
                        </p>
                      </div>
                    </div>

                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-2">
                      {srv.features.map((feat) => (
                        <li
                          key={feat}
                          className="flex items-start gap-2 text-sm text-slate-700"
                        >
                          <CheckCircle2 className="w-4 h-4 text-[#0B6EFD] shrink-0 mt-0.5" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="pt-2 flex flex-wrap items-center gap-3">
                    <Link
                      href={`/contact?institution=${encodeURIComponent(srv.queryTitle)}`}
                      className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#0B6EFD] hover:bg-[#0856CC] text-white text-sm font-semibold shadow-[0_8px_20px_rgba(11,110,253,0.22)] transition-all"
                    >
                      <span>Book a Demo for {srv.title.split(" ")[0]}</span>
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                    <Link
                      href={srv.href}
                      className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-[#D6E6FF] bg-[#F5F9FF] hover:border-[#0B6EFD] text-[#0B6EFD] text-sm font-semibold transition-colors"
                    >
                      <span>View Service Details</span>
                    </Link>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* 4. IMPLEMENTATION & ONBOARDING SUPPORT */}
      <section className="py-12 lg:py-16 bg-white border-b border-slate-100">
        <div className="w-full px-6 sm:px-12 lg:px-24 space-y-8">
          <div className="max-w-2xl space-y-2">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#0B6EFD]">
              Implementation &amp; Support
            </p>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0F172A]">
              Smooth Onboarding Included
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {SUPPORT_SERVICES.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="rounded-2xl border border-slate-200/90 bg-[#F5F9FF]/60 p-6 space-y-3"
                >
                  <div className="w-10 h-10 rounded-xl bg-[#EBF3FF] text-[#0B6EFD] flex items-center justify-center">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="text-base font-bold text-[#0F172A]">
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. SERVICES CTA */}
      <VideoCtaBanner
        headline="Ready Made or Customised, Let's Build Your Campus Setup."
        description="Talk to our team to choose the right setup for your preschool, school or college."
      >
        <Link
          href="/contact"
          className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-[#FBBF24] hover:bg-[#F59E0B] text-slate-950 text-sm sm:text-base font-bold shadow-[0_10px_28px_rgba(251,191,36,0.3)] transition-all"
        >
          <span>Contact Our Team</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
      </VideoCtaBanner>
    </div>
  );
}
