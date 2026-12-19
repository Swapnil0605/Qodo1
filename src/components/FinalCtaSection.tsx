import Link from "next/link";
import { ArrowRight } from "lucide-react";

export function FinalCtaSection() {
  return (
    <section
      id="final-cta"
      className="relative overflow-hidden py-14 sm:py-16 lg:py-20 text-center text-white border-t border-slate-100"
    >
      {/* Full-Section Background Looping Video */}
      <video
        src="/media/videos/hero.webm"
        autoPlay
        loop
        muted
        playsInline
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 w-full h-full object-cover"
      />

      {/* Full-Section Translucent Deep-Blue Overlay matching Qodo Logo */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-br from-[#071A3D]/88 via-[#0A2F6E]/80 to-[#0B6EFD]/75"
      />

      <div className="relative z-10 w-full px-6 sm:px-12 lg:px-24">
        <div className="max-w-3xl mx-auto space-y-6">
          <h2 className="text-3xl sm:text-4xl lg:text-[46px] font-extrabold leading-[1.15] tracking-tight drop-shadow-sm">
            Ready to Simplify Your Institution&apos;s Management?
          </h2>

          <p className="text-sm sm:text-base text-blue-100/95 max-w-xl mx-auto leading-relaxed">
            Speak with our team to tailor Qodo for your preschool, K–12 school, or college.
          </p>

          <div className="pt-2">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-[#FBBF24] hover:bg-[#F59E0B] text-slate-950 text-sm sm:text-base font-bold shadow-[0_10px_28px_rgba(251,191,36,0.35)] transition-all"
            >
              <span>Contact Our Team</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
