import type { Metadata } from "next";
import { Mail, Phone, MapPin, Clock, MessageSquare, ArrowUpRight } from "lucide-react";
import { COMPANY } from "@/data/qodo";
import { ContactForm } from "@/components/ContactForm";

export const metadata: Metadata = {
  title: `Contact Us | ${COMPANY.brandName}`,
  description:
    "Have questions about Qodo for your preschool, school, or college? Reach out to our team at Qiro Tech Innovation Pvt. Ltd.",
};

export default function ContactPage() {
  return (
    <div className="bg-white text-slate-900">
      {/* Clean Header Band */}
      <section className="relative overflow-hidden bg-[#F5F9FF] pt-32 pb-14 lg:pt-36 lg:pb-16 border-b border-blue-100/80">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-20 right-0 w-[460px] h-[320px] rounded-full opacity-55 blur-3xl"
          style={{
            background:
              "radial-gradient(circle, rgba(191, 219, 254, 0.75) 0%, rgba(255, 255, 255, 0) 70%)",
          }}
        />

        <div className="relative z-10 w-full px-6 sm:px-12 lg:px-24">
          <div className="max-w-2xl space-y-4">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#EBF3FF] border border-[#D6E6FF] text-[#0B6EFD] text-xs sm:text-sm font-semibold">
              <MessageSquare className="w-4 h-4 shrink-0" />
              <span>Contact Us</span>
            </div>

            <h1 className="text-3xl sm:text-5xl font-extrabold text-[#0F172A] leading-[1.12] tracking-tight">
              Get in{" "}
              <span className="relative inline-block text-[#0B6EFD] pb-2">
                Touch
                <svg
                  aria-hidden="true"
                  viewBox="0 0 160 14"
                  preserveAspectRatio="none"
                  className="absolute left-0 bottom-0 w-full h-2.5"
                >
                  <path d="M2,10 Q80,1 158,8 Q80,10 2,13 Z" fill="#FBBF24" />
                </svg>
              </span>
            </h1>

            <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
              Have questions about Qodo for your preschool, school, or college? Reach out to our team for demos and software details.
            </p>
          </div>
        </div>
      </section>

      {/* Main Split Section */}
      <section className="py-14 lg:py-20">
        <div className="w-full px-6 sm:px-12 lg:px-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Left Column: Direct Contact Channels */}
            <div className="lg:col-span-5 space-y-5">
              <div className="space-y-1.5">
                <h2 className="text-2xl font-bold text-[#0F172A]">
                  Contact Information
                </h2>
                <p className="text-sm text-slate-600">
                  Reach out through any channel below. We&apos;re here to help.
                </p>
              </div>

              <div className="space-y-4">
                {/* Email */}
                <div className="rounded-2xl border border-slate-200/90 bg-white p-5 flex items-start gap-4 shadow-[0_6px_22px_rgba(15,23,42,0.03)]">
                  <div className="w-11 h-11 rounded-xl bg-[#EBF3FF] text-[#0B6EFD] flex items-center justify-center shrink-0">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div className="space-y-0.5">
                    <div className="text-xs font-bold uppercase tracking-wider text-slate-400">
                      Email
                    </div>
                    <a
                      href={`mailto:${COMPANY.email}`}
                      className="block text-base font-bold text-[#0F172A] hover:text-[#0B6EFD] transition-colors"
                    >
                      {COMPANY.email}
                    </a>
                    <div className="text-xs text-slate-500">{COMPANY.responseSla}</div>
                  </div>
                </div>

                {/* Business Enquiry Phones */}
                <div className="rounded-2xl border border-slate-200/90 bg-white p-5 flex items-start gap-4 shadow-[0_6px_22px_rgba(15,23,42,0.03)]">
                  <div className="w-11 h-11 rounded-xl bg-[#EBF3FF] text-[#0B6EFD] flex items-center justify-center shrink-0">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div className="space-y-1">
                    <div className="text-xs font-bold uppercase tracking-wider text-slate-400">
                      Business Enquiry
                    </div>
                    <div className="space-y-0.5">
                      {COMPANY.phones.map((phone) => (
                        <a
                          key={phone}
                          href={`tel:${phone.replace(/\s+/g, "")}`}
                          className="block text-base font-bold text-[#0F172A] hover:text-[#0B6EFD] transition-colors"
                        >
                          {phone}
                        </a>
                      ))}
                    </div>
                    <div className="inline-flex items-center gap-1.5 text-xs text-slate-500 pt-0.5">
                      <Clock className="w-3.5 h-3.5 text-[#FBBF24]" />
                      <span>{COMPANY.hours}</span>
                    </div>
                  </div>
                </div>

                {/* Office Address */}
                <div className="rounded-2xl border border-slate-200/90 bg-white p-5 flex items-start gap-4 shadow-[0_6px_22px_rgba(15,23,42,0.03)]">
                  <div className="w-11 h-11 rounded-xl bg-[#EBF3FF] text-[#0B6EFD] flex items-center justify-center shrink-0">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div className="space-y-1.5">
                    <div className="text-xs font-bold uppercase tracking-wider text-slate-400">
                      Office
                    </div>
                    <div className="text-sm font-bold text-[#0F172A]">
                      {COMPANY.address.company}
                    </div>
                    <address className="not-italic text-xs sm:text-sm text-slate-600 leading-relaxed">
                      {COMPANY.address.line1}
                      <br />
                      {COMPANY.address.line2}
                      <br />
                      {COMPANY.address.cityStatePin}
                    </address>
                    <a
                      href="https://maps.google.com/?q=Vantage+Capital+Hinjawadi+Pune+411057"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-semibold text-[#0B6EFD] hover:underline pt-0.5"
                    >
                      <span>View on Maps</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column: Interactive Enquiry Form */}
            <div className="lg:col-span-7">
              <ContactForm />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
