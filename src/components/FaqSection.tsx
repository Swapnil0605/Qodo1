"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { HelpCircle, ChevronDown, ArrowRight } from "lucide-react";
import { COMPANY } from "@/data/qodo";

gsap.registerPlugin(ScrollTrigger);

interface FaqItem {
  question: string;
  answer: string;
}

const FAQS: FaqItem[] = [
  {
    question: "Which institutions can use Qodo?",
    answer:
      "Qodo is built for Preschools & Daycares (Playgroup, Nursery, LKG, UKG & Daycare), K12 Schools (Primary, Middle & Senior Secondary), Colleges & Institutes (B.Tech, B.Sc, B.A., B.Com & MBA) as well as Multi Campus Groups.",
  },
  {
    question: "Can Qodo be customised?",
    answer:
      "Yes. We configure class or department hierarchies, fee slabs, digital certificate templates, alert channels and granular role based permissions to match how your institution operates.",
  },
  {
    question: "Is a mobile application available?",
    answer:
      "Yes. Qodo provides dedicated mobile first portal workflows for principals, administrators, teachers, faculty and parents so daily attendance, fee tracking, homework, student notes and certificates stay accessible from anywhere.",
  },
  {
    question: "How can we request a demo?",
    answer: `You can book a walkthrough anytime via our Contact page, email us at ${COMPANY.email} or call ${COMPANY.phones[0]} / ${COMPANY.phones[1]}. Our team responds within 24 hours.`,
  },
  {
    question: "What support is available?",
    answer: `Our team at ${COMPANY.parentCompany} handles guided data migration, institution specific setup, hands on staff training and ongoing technical support (${COMPANY.hours}).`,
  },
];

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    const ctx = gsap.context(() => {
      const leftItems = Array.from(
        section.querySelectorAll<HTMLElement>(".faq-left-item")
      );
      const ladderItems = Array.from(
        section.querySelectorAll<HTMLElement>(".faq-ladder-item")
      );

      let activeTl: gsap.core.Timeline | null = null;

      const resetState = () => {
        activeTl?.kill();
        gsap.set(leftItems, { opacity: 0, y: 24, overwrite: "auto" });
        gsap.set(ladderItems, { opacity: 0, y: 32, x: 24, overwrite: "auto" });
      };

      const playLadderSequence = () => {
        activeTl?.kill();
        activeTl = gsap.timeline();

        // 1. Left column text appears first
        activeTl.fromTo(
          leftItems,
          { opacity: 0, y: 24 },
          {
            opacity: 1,
            y: 0,
            duration: 0.55,
            stagger: 0.08,
            ease: "power3.out",
          }
        );

        // 2. Then FAQ questions step in one by one ladder wise
        activeTl.fromTo(
          ladderItems,
          { opacity: 0, y: 32, x: 24 },
          {
            opacity: 1,
            y: 0,
            x: 0,
            duration: 0.48,
            stagger: 0.14,
            ease: "power3.out",
          },
          "-=0.18"
        );
      };

      const rect = section.getBoundingClientRect();
      if (rect.top > window.innerHeight * 0.75) {
        resetState();
      } else {
        playLadderSequence();
      }

      ScrollTrigger.create({
        trigger: section,
        start: "top 75%",
        end: "bottom 25%",
        invalidateOnRefresh: true,
        onEnter: playLadderSequence,
        onEnterBack: playLadderSequence,
        onLeave: resetState,
        onLeaveBack: resetState,
      });
    }, section);

    const rafId = requestAnimationFrame(() => ScrollTrigger.refresh());

    return () => {
      cancelAnimationFrame(rafId);
      ctx.revert();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id="faq"
      className="bg-[#F5F9FF] py-12 lg:py-16 border-t border-blue-100/80 overflow-hidden"
    >
      <div className="w-full px-6 sm:px-12 lg:px-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-start">
          {/* Left Column: Clean Header (appears first) */}
          <div className="lg:col-span-5 space-y-5">
            <div className="faq-left-item inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#EBF3FF] border border-[#D6E6FF] text-[#0B6EFD] text-xs sm:text-sm font-semibold">
              <HelpCircle className="w-4 h-4 shrink-0" />
              <span>Frequently Asked Questions</span>
            </div>

            <h2 className="faq-left-item text-3xl sm:text-4xl font-extrabold text-[#0F172A] leading-[1.15] tracking-tight">
              Got Questions?{" "}
              <span className="relative inline-block text-[#0B6EFD] pb-2">
                We&apos;ve Got Answers.
                <svg
                  aria-hidden="true"
                  viewBox="0 0 280 14"
                  preserveAspectRatio="none"
                  className="absolute left-0 bottom-0 w-full h-2.5"
                >
                  <path d="M2,10 Q140,1 278,8 Q140,10 2,13 Z" fill="#FBBF24" />
                </svg>
              </span>
            </h2>

            <p className="faq-left-item text-base text-slate-600 leading-relaxed max-w-md">
              Quick answers on institution fit, customisation, mobile access, demos and ongoing onboarding support.
            </p>

            <div className="faq-left-item pt-1">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#0B6EFD] hover:bg-[#0856CC] text-white text-sm font-semibold shadow-[0_8px_22px_rgba(11,110,253,0.22)] transition-all"
              >
                <span>Ask Our Team</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          {/* Right Column: Clean Interactive Accordion (appears one by one ladder wise) */}
          <div className="lg:col-span-7 space-y-3.5">
            {FAQS.map((item, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div
                  key={item.question}
                  className={`faq-ladder-item rounded-2xl border bg-white transition-colors duration-200 ${
                    isOpen
                      ? "border-[#0B6EFD]/40 shadow-[0_12px_32px_rgba(11,110,253,0.08)]"
                      : "border-slate-200/80 hover:border-blue-200"
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setOpenIndex(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    className="w-full px-6 py-5 flex items-center justify-between gap-4 text-left cursor-pointer"
                  >
                    <span
                      className={`text-base sm:text-[17px] font-bold transition-colors ${
                        isOpen ? "text-[#0B6EFD]" : "text-[#0F172A]"
                      }`}
                    >
                      {item.question}
                    </span>
                    <span
                      className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-all duration-200 ${
                        isOpen
                          ? "bg-[#0B6EFD] text-white rotate-180"
                          : "bg-[#EBF3FF] text-[#0B6EFD]"
                      }`}
                    >
                      <ChevronDown className="w-4 h-4" />
                    </span>
                  </button>

                  {isOpen && (
                    <div className="px-6 pb-5 pt-0 text-sm sm:text-[15px] text-slate-600 leading-relaxed border-t border-slate-100/80">
                      <p className="pt-3.5">{item.answer}</p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
