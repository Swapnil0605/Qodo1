"use client";

import React, { useState, useEffect } from "react";
import { CheckCircle2, Send } from "lucide-react";

const INSTITUTION_TYPES = [
  "Preschool / Daycare",
  "K–12 School",
  "College / Institute",
  "Multi-Campus Group",
];

export function ContactForm() {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    institutionName: "",
    institutionType: INSTITUTION_TYPES[1],
    message: "",
  });

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const inst = params.get("institution");
    if (inst) {
      setFormData((prev) => ({ ...prev, institutionName: inst }));
    }
  }, []);

  if (submitted) {
    return (
      <div className="rounded-2xl border border-emerald-200 bg-emerald-50/70 p-8 text-center space-y-4">
        <div className="w-12 h-12 rounded-full bg-emerald-600 text-white flex items-center justify-center mx-auto">
          <CheckCircle2 className="w-6 h-6" />
        </div>
        <h3 className="text-xl font-bold text-slate-900">Enquiry Received</h3>
        <p className="text-sm text-slate-600 max-w-md mx-auto">
          Thank you, <span className="font-semibold text-slate-900">{formData.fullName}</span>. Our Qodo team will respond within 24 hours.
        </p>
        <button
          type="button"
          onClick={() => setSubmitted(false)}
          className="px-5 py-2.5 rounded-full bg-[#0B6EFD] text-white text-sm font-semibold cursor-pointer"
        >
          Send Another Message
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        setSubmitted(true);
      }}
      className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm space-y-5"
    >
      <h2 className="text-2xl font-bold text-[#0F172A]">Send an Enquiry</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <input
          type="text"
          required
          placeholder="Full Name *"
          value={formData.fullName}
          onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
          className="w-full px-4 py-2.5 rounded-lg border border-slate-300 text-sm focus:outline-none focus:border-[#0B6EFD]"
        />
        <input
          type="email"
          required
          placeholder="Email Address *"
          value={formData.email}
          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
          className="w-full px-4 py-2.5 rounded-lg border border-slate-300 text-sm focus:outline-none focus:border-[#0B6EFD]"
        />
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <input
          type="tel"
          placeholder="Phone Number (Optional)"
          value={formData.phone}
          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
          className="w-full px-4 py-2.5 rounded-lg border border-slate-300 text-sm focus:outline-none focus:border-[#0B6EFD]"
        />
        <input
          type="text"
          placeholder="Institution Name"
          value={formData.institutionName}
          onChange={(e) =>
            setFormData({ ...formData, institutionName: e.target.value })
          }
          className="w-full px-4 py-2.5 rounded-lg border border-slate-300 text-sm focus:outline-none focus:border-[#0B6EFD]"
        />
      </div>
      <div className="grid grid-cols-2 gap-2.5">
        {INSTITUTION_TYPES.map((type) => (
          <button
            key={type}
            type="button"
            onClick={() => setFormData({ ...formData, institutionType: type })}
            className={`px-3 py-2 rounded-lg border text-xs font-semibold text-left cursor-pointer ${
              formData.institutionType === type
                ? "bg-[#EBF3FF] border-[#0B6EFD] text-[#0B6EFD]"
                : "border-slate-200 text-slate-600"
            }`}
          >
            {type}
          </button>
        ))}
      </div>
      <textarea
        rows={4}
        required
        placeholder="Tell us about your campus requirements *"
        value={formData.message}
        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
        className="w-full px-4 py-2.5 rounded-lg border border-slate-300 text-sm focus:outline-none focus:border-[#0B6EFD] resize-none"
      />
      <button
        type="submit"
        className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#0B6EFD] hover:bg-[#0856CC] text-white text-sm font-semibold cursor-pointer"
      >
        <span>Send Enquiry</span>
        <Send className="w-4 h-4" />
      </button>
    </form>
  );
}
