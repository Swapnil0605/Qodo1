import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { VideoCtaBanner } from "@/components/VideoCtaBanner";

export function FinalCtaSection() {
  return (
    <VideoCtaBanner
      id="final-cta"
      headline="Ready to Simplify Your Institution's Management?"
      description="Speak with our team to tailor Qodo for your preschool, K12 school or college."
    >
      <Link
        href="/contact"
        className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-[#FBBF24] hover:bg-[#F59E0B] text-slate-950 text-sm sm:text-base font-bold shadow-[0_10px_28px_rgba(251,191,36,0.35)] transition-all"
      >
        <span>Contact Our Team</span>
        <ArrowRight className="w-4 h-4" />
      </Link>
    </VideoCtaBanner>
  );
}
