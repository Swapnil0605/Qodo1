"use client";

import React, { useEffect, useRef, useState } from "react";

export function MissionVisionSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        setVisible(entry.isIntersecting);
      },
      { threshold: 0.15 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="mission-vision"
      className="relative overflow-hidden py-14 lg:py-20 bg-[#F5F9FF] border-b border-blue-100/80"
    >
      <div className="space-y-10 lg:space-y-12">
        {/* ROW 1: Left Heading ("Our Mission & Vision") + Mission Pill sliding in FIRST from RIGHT */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          {/* Left Heading */}
          <div className="px-6 sm:px-12 lg:pl-24 lg:pr-6 shrink-0 space-y-4">
            <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-extrabold text-[#0F172A] leading-[1.12] tracking-tight">
              Our Mission
              <br />
              <span className="text-[#0B6EFD]">&amp; Vision</span>
            </h2>
            {/* Two-tone accent lines matching reference */}
            <div className="space-y-1.5 w-24">
              <div className="h-[3px] w-full rounded-full bg-[#0F172A]" />
              <div className="h-[3px] w-4/5 rounded-full bg-[#FBBF24]" />
            </div>
          </div>

          {/* Mission Banner (enters FIRST from the RIGHT) */}
          <div
            className={`w-full lg:flex-1 lg:min-w-0 xl:flex-none xl:w-[64%] pl-6 sm:pl-12 lg:pl-0 transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform ${
              visible ? "translate-x-0 opacity-100" : "translate-x-28 opacity-0"
            }`}
          >
            <div className="relative flex flex-col sm:flex-row items-center gap-5 sm:gap-6 bg-white border border-r-0 border-[#D6E6FF] rounded-l-[40px] sm:rounded-l-full shadow-[0_14px_38px_rgba(11,110,253,0.08)] p-5 sm:p-4 sm:pr-12 lg:pr-24">
              {/* Circular Mission Illustration */}
              <div className="w-28 h-28 sm:w-40 sm:h-40 xl:w-44 xl:h-44 rounded-full bg-white border-4 border-[#0B6EFD]/25 shadow-[0_10px_28px_rgba(11,110,253,0.14)] overflow-hidden shrink-0">
                <img
                  src="/media/images/mission.png"
                  alt="Qodo Mission Illustration"
                  className="w-full h-full object-cover object-center"
                />
              </div>

              {/* Mission Text */}
              <div className="space-y-2 text-center sm:text-left py-2">
                <h3 className="text-2xl font-extrabold text-[#0F172A]">
                  Mission
                </h3>
                <p className="text-sm sm:text-[15px] text-slate-600 leading-relaxed max-w-lg">
                  To simplify everyday preschool, school and college administration through clear software that saves staff time, keeps institutional records accurate and strengthens parent and educator communication.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* ROW 2: Vision Pill sliding in SECOND from LEFT */}
        <div className="flex justify-start">
          <div
            className={`w-full lg:w-[74%] xl:w-[64%] pr-6 sm:pr-12 lg:pr-0 transition-all duration-700 delay-300 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform ${
              visible ? "translate-x-0 opacity-100" : "-translate-x-28 opacity-0"
            }`}
          >
            <div className="relative flex flex-col-reverse sm:flex-row items-center justify-end gap-5 sm:gap-6 bg-white border border-l-0 border-[#D6E6FF] rounded-r-[40px] sm:rounded-r-full shadow-[0_14px_38px_rgba(11,110,253,0.08)] p-5 sm:p-4 sm:pl-12 lg:pl-24">
              {/* Vision Text */}
              <div className="space-y-2 text-center sm:text-right py-2">
                <h3 className="text-2xl font-extrabold text-[#0F172A]">
                  Vision
                </h3>
                <p className="text-sm sm:text-[15px] text-slate-600 leading-relaxed max-w-lg">
                  To empower educational institutions at every stage with dependable, accessible digital systems, helping educators spend less time on paperwork and more time supporting student growth.
                </p>
              </div>

              {/* Circular Vision Illustration */}
              <div className="w-28 h-28 sm:w-40 sm:h-40 xl:w-44 xl:h-44 rounded-full bg-white border-4 border-[#FBBF24]/60 shadow-[0_10px_28px_rgba(251,191,36,0.18)] overflow-hidden shrink-0">
                <img
                  src="/media/images/vision.png"
                  alt="Qodo Vision Illustration"
                  className="w-full h-full object-cover object-center"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
