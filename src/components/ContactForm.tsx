"use client";

import React, { useState, useEffect } from "react";
import { CheckCircle2, Send, AlertCircle } from "lucide-react";

const FORMSUBMIT_ENDPOINT = "https://formsubmit.co/ajax/commercial@qirotec.com";

const INSTITUTION_TYPES = [
  "Preschool / Daycare",
  "K12 School",
  "College / Institute",
  "Multi Campus Group",
];

export function ContactForm() {
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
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

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitting(true);
    setErrorMsg(null);

    try {
      const payload = new FormData(e.currentTarget);
      payload.set("institution_type", formData.institutionType);

      const response = await fetch(FORMSUBMIT_ENDPOINT, {
        method: "POST",
        headers: {
          Accept: "application/json",
        },
        body: payload,
      });

      const result = await response.json().catch(() => null);

      if (response.ok && result?.success !== "false") {
        setSubmitted(true);
      } else {
        setErrorMsg(
          result?.message || "Something went wrong. Please try again."
        );
      }
    } catch {
      setErrorMsg("Network error. Please check your connection and try again.");
    } finally {
      setSubmitting(false);
    }
  };

  if (submitted) {
    return (
      <div className="rounded-3xl border border-emerald-200 bg-emerald-50/70 p-8 sm:p-12 text-center space-y-4">
        <div className="w-12 h-12 rounded-full bg-emerald-600 text-white flex items-center justify-center mx-auto">
          <CheckCircle2 className="w-6 h-6" />
        </div>
        <h3 className="text-2xl font-bold text-[#0F172A]">Enquiry Received</h3>
        <p className="text-sm sm:text-base text-slate-600 max-w-md mx-auto leading-relaxed">
          Thank you, <span className="font-semibold text-[#0F172A]">{formData.fullName}</span>. Our Qodo team will respond within 24 hours regarding{" "}
          <span className="font-semibold text-[#0F172A]">{formData.institutionType}</span>.
        </p>
        <div className="pt-2">
          <button
            type="button"
            onClick={() => {
              setSubmitted(false);
              setErrorMsg(null);
              setFormData({
                fullName: "",
                email: "",
                phone: "",
                institutionName: "",
                institutionType: INSTITUTION_TYPES[1],
                message: "",
              });
            }}
            className="px-6 py-2.5 rounded-full bg-[#0B6EFD] hover:bg-[#0856CC] text-white text-sm font-semibold transition-colors cursor-pointer"
          >
            Send Another Enquiry
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-3xl border border-[#D6E6FF] bg-white p-6 sm:p-9 shadow-[0_18px_48px_rgba(11,110,253,0.08)] space-y-5"
    >
      {/* FormSubmit configuration fields */}
      <input type="hidden" name="institution_type" value={formData.institutionType} />
      <input type="hidden" name="_subject" value="New Qodo Website Enquiry" />
      <input type="hidden" name="_template" value="table" />
      <input type="hidden" name="_captcha" value="false" />

      <div className="space-y-1 pb-2 border-b border-slate-100">
        <h2 className="text-2xl font-bold text-[#0F172A]">Send an Enquiry</h2>
        <p className="text-sm text-slate-500">
          Fill in your details and our team will schedule a quick demo.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="space-y-1.5">
          <label
            htmlFor="fullName"
            className="block text-xs font-semibold text-slate-700"
          >
            Full Name *
          </label>
          <input
            id="fullName"
            name="name"
            type="text"
            required
            placeholder="Your full name"
            value={formData.fullName}
            onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
            className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm text-slate-900 focus:outline-none focus:border-[#0B6EFD] focus:ring-2 focus:ring-blue-500/15"
          />
        </div>

        <div className="space-y-1.5">
          <label
            htmlFor="email"
            className="block text-xs font-semibold text-slate-700"
          >
            Email Address *
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            placeholder="you@institution.edu"
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm text-slate-900 focus:outline-none focus:border-[#0B6EFD] focus:ring-2 focus:ring-blue-500/15"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="space-y-1.5">
          <label
            htmlFor="phone"
            className="block text-xs font-semibold text-slate-700"
          >
            Phone Number (Optional)
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            placeholder="+91 98XXXXXXXX"
            value={formData.phone}
            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
            className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm text-slate-900 focus:outline-none focus:border-[#0B6EFD] focus:ring-2 focus:ring-blue-500/15"
          />
        </div>

        <div className="space-y-1.5">
          <label
            htmlFor="institutionName"
            className="block text-xs font-semibold text-slate-700"
          >
            Institution Name
          </label>
          <input
            id="institutionName"
            name="institution_name"
            type="text"
            placeholder="Preschool, School or College name"
            value={formData.institutionName}
            onChange={(e) =>
              setFormData({ ...formData, institutionName: e.target.value })
            }
            className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm text-slate-900 focus:outline-none focus:border-[#0B6EFD] focus:ring-2 focus:ring-blue-500/15"
          />
        </div>
      </div>

      <div className="space-y-2">
        <span className="block text-xs font-semibold text-slate-700">
          Institution Type *
        </span>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          {INSTITUTION_TYPES.map((type) => {
            const active = formData.institutionType === type;
            return (
              <button
                key={type}
                type="button"
                onClick={() => setFormData({ ...formData, institutionType: type })}
                className={`px-3.5 py-2.5 rounded-xl border text-xs sm:text-sm font-semibold text-left transition-all cursor-pointer ${
                  active
                    ? "bg-[#EBF3FF] border-[#0B6EFD] text-[#0B6EFD]"
                    : "border-slate-200 text-slate-600 hover:border-blue-200"
                }`}
              >
                {type}
              </button>
            );
          })}
        </div>
      </div>

      <div className="space-y-1.5">
        <label
          htmlFor="message"
          className="block text-xs font-semibold text-slate-700"
        >
          Message *
        </label>
        <textarea
          id="message"
          name="message"
          rows={4}
          required
          placeholder="Tell us about your campus and what you'd like to manage..."
          value={formData.message}
          onChange={(e) => setFormData({ ...formData, message: e.target.value })}
          className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm text-slate-900 focus:outline-none focus:border-[#0B6EFD] focus:ring-2 focus:ring-blue-500/15 resize-none"
        />
      </div>

      {errorMsg && (
        <div
          role="alert"
          className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 flex items-center gap-2.5 text-xs sm:text-sm text-rose-700"
        >
          <AlertCircle className="w-4 h-4 shrink-0" />
          <span>{errorMsg}</span>
        </div>
      )}

      <div className="pt-1">
        <button
          type="submit"
          disabled={submitting}
          className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#0B6EFD] hover:bg-[#0856CC] disabled:opacity-60 disabled:cursor-not-allowed text-white text-sm font-semibold shadow-[0_10px_24px_rgba(11,110,253,0.22)] transition-all cursor-pointer"
        >
          <span>{submitting ? "Sending..." : "Send Enquiry"}</span>
          <Send className="w-4 h-4" />
        </button>
      </div>
    </form>
  );
}
