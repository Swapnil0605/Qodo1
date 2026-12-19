import Link from "next/link";
import { COMPANY } from "@/data/qodo";

export default function ServicesPage() {
  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 pt-28 pb-16 space-y-6">
      <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#0B6EFD]">
        Our Services
      </p>
      <h1 className="text-3xl sm:text-4xl font-extrabold text-[#0F172A]">
        Complete Education Management System for Every Institution
      </h1>
      <p className="text-base text-slate-600 leading-relaxed">
        {COMPANY.description}
      </p>
      <div className="pt-4">
        <Link
          href="/contact"
          className="inline-flex px-6 py-3 rounded-full bg-[#0B6EFD] hover:bg-[#0856CC] text-white text-sm font-semibold transition-colors"
        >
          Book a Demo
        </Link>
      </div>
    </div>
  );
}
