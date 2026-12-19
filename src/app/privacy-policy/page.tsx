import Link from "next/link";
import { COMPANY } from "@/data/qodo";

export default function PrivacyPolicyPage() {
  return (
    <div className="max-w-3xl mx-auto px-6 pt-28 pb-16 space-y-6">
      <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#0B6EFD]">
        Legal
      </p>
      <h1 className="text-3xl font-extrabold text-[#0F172A]">Privacy Policy</h1>
      <p className="text-sm text-slate-600 leading-relaxed">
        {COMPANY.parentCompany} (&quot;Qodo&quot;) respects the privacy of educational institutions, administrators, teachers, students, and parents. Institutional records remain the property of each institution and are governed by role-based access permissions.
      </p>
      <p className="text-sm text-slate-600 leading-relaxed">
        Enquiry details submitted via our website are used solely to respond to demo and support requests. For privacy inquiries, contact{" "}
        <a href={`mailto:${COMPANY.email}`} className="text-[#0B6EFD] font-semibold hover:underline">
          {COMPANY.email}
        </a>
        .
      </p>
      <Link href="/" className="inline-block text-sm font-semibold text-[#0B6EFD] hover:underline">
        ← Back to Home
      </Link>
    </div>
  );
}
