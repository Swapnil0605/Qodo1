import Link from "next/link";
import { COMPANY } from "@/data/qodo";

export default function AboutPage() {
  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 pt-28 pb-16 space-y-6">
      <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#0B6EFD]">
        About Us
      </p>
      <h1 className="text-3xl sm:text-4xl font-extrabold text-[#0F172A]">
        Modernizing Education Operations at Every Level
      </h1>
      <p className="text-base text-slate-600 leading-relaxed">
        {COMPANY.brandName} is an education management software platform by {COMPANY.parentCompany}, built to empower preschools, K-12 schools, and colleges with connected, reliable cloud solutions.
      </p>
      <div className="pt-4">
        <Link
          href="/contact"
          className="inline-flex px-6 py-3 rounded-full bg-[#0B6EFD] hover:bg-[#0856CC] text-white text-sm font-semibold transition-colors"
        >
          Contact Our Team
        </Link>
      </div>
    </div>
  );
}
