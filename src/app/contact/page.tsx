import { COMPANY } from "@/data/qodo";
import { ContactForm } from "@/components/ContactForm";

export default function ContactPage() {
  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-28 pb-16 grid grid-cols-1 lg:grid-cols-12 gap-10">
      <div className="lg:col-span-5 space-y-4">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#0B6EFD]">
          Contact Us
        </p>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-[#0F172A]">
          Get in Touch
        </h1>
        <p className="text-sm text-slate-600 leading-relaxed">
          Have questions about Qodo for your preschool, school, or college? Reach out to our team at {COMPANY.parentCompany}.
        </p>
        <div className="space-y-2 text-sm text-slate-700 pt-2">
          <div>
            <strong>Email:</strong> {COMPANY.email} ({COMPANY.responseSla})
          </div>
          <div>
            <strong>Phone:</strong> {COMPANY.phones.join(" / ")}
          </div>
          <div>
            <strong>Hours:</strong> {COMPANY.hours}
          </div>
          <div>
            <strong>Office:</strong> {COMPANY.address.full}
          </div>
        </div>
      </div>
      <div className="lg:col-span-7">
        <ContactForm />
      </div>
    </div>
  );
}
