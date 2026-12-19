import Link from "next/link";
import { COMPANY } from "@/data/qodo";

export default function TermsPage() {
  return (
    <div className="max-w-3xl mx-auto px-6 pt-28 pb-16 space-y-6">
      <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#0B6EFD]">
        Legal
      </p>
      <h1 className="text-3xl font-extrabold text-[#0F172A]">Terms of Service</h1>
      <p className="text-sm text-slate-600 leading-relaxed">
        These Terms of Service govern use of the Qodo cloud education management platform and onboarding services provided by {COMPANY.parentCompany}.
      </p>
      <p className="text-sm text-slate-600 leading-relaxed">
        Institutions are responsible for managing user role assignments and student data accuracy within their workspace. Support is available {COMPANY.hours} via {COMPANY.email}.
      </p>
      <Link href="/" className="inline-block text-sm font-semibold text-[#0B6EFD] hover:underline">
        ← Back to Home
      </Link>
    </div>
  );
}
