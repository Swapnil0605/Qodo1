"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, Calendar, ChevronDown, ArrowRight, ArrowUpRight } from "lucide-react";

const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Product", href: "/product" },
  { label: "Services", href: "/services" },
  { label: "Contact Us", href: "/contact" },
];

const SERVICE_DROPDOWN_ITEMS = [
  {
    label: "Preschool & Daycare",
    href: "/services/preschool",
  },
  {
    label: "School Management",
    href: "/services/school",
  },
  {
    label: "College Management",
    href: "/services/college",
  },
];

export function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const [pastHero, setPastHero] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const updateNavbarState = () => {
      const heroEl = document.getElementById("hero-section");
      if (!heroEl) {
        setPastHero(true);
        return;
      }
      // Switch to curved white navbar the moment the user begins scrolling
      setPastHero(window.scrollY > 12);
    };

    updateNavbarState();
    window.addEventListener("scroll", updateNavbarState, { passive: true });
    window.addEventListener("resize", updateNavbarState, { passive: true });
    return () => {
      window.removeEventListener("scroll", updateNavbarState);
      window.removeEventListener("resize", updateNavbarState);
    };
  }, [pathname]);

  useEffect(() => {
    setMobileOpen(false);
    setServicesOpen(false);
    setMobileServicesOpen(false);
  }, [pathname]);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(e.target as Node)
      ) {
        setServicesOpen(false);
      }
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setServicesOpen(false);
        setMobileOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [mobileOpen]);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        pastHero ? "px-6 sm:px-12 lg:px-24 pt-3" : "px-6 sm:px-12 lg:px-24 pt-1"
      }`}
    >
      <div
        className={`mx-auto flex items-center justify-between gap-6 transition-all duration-300 ${
          pastHero
            ? "max-w-6xl h-[76px] px-6 sm:px-8 rounded-full bg-white/95 backdrop-blur-md border border-slate-200/80 shadow-[0_12px_36px_rgba(15,23,42,0.10)]"
            : "w-full h-24 px-0 rounded-none bg-transparent border border-transparent shadow-none"
        }`}
      >
        {/* Brand Logo */}
        <Link href="/" className="flex items-center shrink-0">
          <img
            src="/media/images/qodo-logo.png"
            alt="Qodo Education Management"
            className={`w-auto object-contain transition-all duration-300 ${
              pastHero ? "h-12 sm:h-14" : "h-14 sm:h-16"
            }`}
          />
        </Link>

        {/* Center Navigation: Home, About Us, Product, Services Dropdown, Contact Us */}
        <nav
          className="hidden lg:flex items-center gap-5 xl:gap-9"
          aria-label="Primary Navigation"
        >
          {NAV_LINKS.map((item) => {
            const isServices = item.href === "/services";
            const active = isServices
              ? pathname === "/services" || pathname.startsWith("/services/")
              : pathname === item.href;

            if (isServices) {
              return (
                <div
                  key={item.href}
                  ref={dropdownRef}
                  className="relative"
                  onMouseEnter={() => setServicesOpen(true)}
                  onMouseLeave={() => setServicesOpen(false)}
                >
                  <div className="flex items-center gap-1">
                    <Link
                      href={item.href}
                      onClick={() => setServicesOpen(false)}
                      className={`relative py-1.5 text-[15.5px] xl:text-[17px] font-medium whitespace-nowrap transition-colors ${
                        active
                          ? "text-[#0B6EFD] font-semibold"
                          : "text-slate-900 hover:text-[#0B6EFD]"
                      }`}
                    >
                      <span>{item.label}</span>
                      {active && (
                        <span
                          aria-hidden="true"
                          className="absolute left-0 right-0 -bottom-0.5 h-[2.5px] rounded-full bg-[#0B6EFD]"
                        />
                      )}
                    </Link>
                    <button
                      type="button"
                      aria-label="Toggle Services menu"
                      aria-expanded={servicesOpen}
                      onClick={() => setServicesOpen((prev) => !prev)}
                      className={`p-1 rounded-md transition-colors cursor-pointer ${
                        active
                          ? "text-[#0B6EFD]"
                          : "text-slate-700 hover:text-[#0B6EFD]"
                      }`}
                    >
                      <ChevronDown
                        className={`w-4 h-4 transition-transform duration-200 ${
                          servicesOpen ? "rotate-180" : ""
                        }`}
                      />
                    </button>
                  </div>

                  {/* Services Dropdown Panel */}
                  {servicesOpen && (
                    <div className="absolute left-0 top-full pt-3 w-[290px] z-50">
                      <div className="rounded-2xl bg-white border border-slate-200/85 shadow-[0_24px_60px_rgba(15,23,42,0.12)] px-7 py-6">
                        <div className="pb-4">
                          <span className="block text-sm font-extrabold uppercase tracking-[0.14em] text-[#0F172A]">
                            Services
                          </span>
                        </div>

                        <div className="space-y-3.5">
                          {SERVICE_DROPDOWN_ITEMS.map((sub) => {
                            const subActive = pathname === sub.href;
                            return (
                              <Link
                                key={sub.href}
                                href={sub.href}
                                onClick={() => setServicesOpen(false)}
                                className={`group flex items-center justify-between gap-4 py-1 text-[15px] transition-colors ${
                                  subActive
                                    ? "text-[#0B6EFD] font-semibold"
                                    : "text-slate-800 font-normal hover:text-[#0B6EFD]"
                                }`}
                              >
                                <span>{sub.label}</span>
                                <ArrowRight
                                  className={`w-4 h-4 shrink-0 transition-all duration-200 group-hover:translate-x-1 ${
                                    subActive
                                      ? "text-[#0B6EFD]"
                                      : "text-slate-400 group-hover:text-[#0B6EFD]"
                                  }`}
                                />
                              </Link>
                            );
                          })}
                          <Link
                            href="/services"
                            onClick={() => setServicesOpen(false)}
                            className={`group flex items-center justify-between gap-4 pt-2.5 border-t border-slate-100 text-[14px] transition-colors ${
                              pathname === "/services"
                                ? "text-[#0B6EFD] font-semibold"
                                : "text-slate-500 font-normal hover:text-[#0B6EFD]"
                            }`}
                          >
                            <span>All Services</span>
                            <ArrowRight className="w-4 h-4 shrink-0 text-slate-400 group-hover:text-[#0B6EFD] group-hover:translate-x-1 transition-all duration-200" />
                          </Link>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              );
            }

            return (
              <Link
                key={item.href}
                href={item.href}
                className={`relative py-1.5 text-[15.5px] xl:text-[17px] font-medium whitespace-nowrap transition-colors ${
                  active
                    ? "text-[#0B6EFD] font-semibold"
                    : "text-slate-900 hover:text-[#0B6EFD]"
                }`}
              >
                <span>{item.label}</span>
                {active && (
                  <span
                    aria-hidden="true"
                    className="absolute left-0 right-0 -bottom-0.5 h-[2.5px] rounded-full bg-[#0B6EFD]"
                  />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Right Primary CTA */}
        <div className="hidden lg:flex items-center shrink-0">
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 px-5 xl:px-6 py-2.5 rounded-full bg-[#0B6EFD] hover:bg-[#0856CC] text-white text-[15px] xl:text-[16px] font-semibold whitespace-nowrap shadow-[0_8px_22px_rgba(11,110,253,0.25)] transition-all"
          >
            <Calendar className="w-[17px] h-[17px]" />
            <span>Book a Demo</span>
          </Link>
        </div>

        {/* Mobile & Tablet Menu Toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="lg:hidden w-10 h-10 rounded-xl border border-slate-200/90 bg-white/90 text-slate-900 hover:bg-slate-100 flex items-center justify-center transition-colors cursor-pointer"
          aria-label="Toggle Menu"
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile & Tablet Slide-Over Drawer Navigation */}
      {mobileOpen && (
        <div
          className="lg:hidden fixed inset-0 z-50 flex"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile Navigation"
        >
          {/* Dimmed Backdrop Overlay */}
          <div
            aria-hidden="true"
            onClick={() => setMobileOpen(false)}
            className="fixed inset-0 bg-slate-950/45 backdrop-blur-[2px]"
          />

          {/* Left Slide-Over Panel */}
          <div className="relative z-10 w-[82%] max-w-[330px] h-full bg-white shadow-[0_24px_60px_rgba(15,23,42,0.28)] flex flex-col justify-between">
            {/* Drawer Header: Qodo Logo + Brand Name + Circular Close Button */}
            <div className="px-5 py-4 border-b border-slate-100 flex items-center justify-between gap-3 shrink-0">
              <Link
                href="/"
                onClick={() => setMobileOpen(false)}
                className="flex items-center gap-2.5 min-w-0"
              >
                <img
                  src="/media/images/qodo-logo.png"
                  alt="Qodo Education Management"
                  className="h-9 w-auto object-contain shrink-0"
                />
              </Link>

              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Close Menu"
                className="w-9 h-9 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-700 flex items-center justify-center shrink-0 transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Vertical Navigation Stack */}
            <nav
              aria-label="Mobile Primary Navigation"
              className="flex-1 overflow-y-auto divide-y divide-slate-100"
            >
              {NAV_LINKS.map((item) => {
                const isServices = item.href === "/services";
                const active = isServices
                  ? pathname === "/services" || pathname.startsWith("/services/")
                  : pathname === item.href;

                if (isServices) {
                  return (
                    <div key={item.href}>
                      <div
                        className={`flex items-center justify-between transition-colors ${
                          active ? "bg-[#EBF3FF]" : "hover:bg-slate-50"
                        }`}
                      >
                        <Link
                          href={item.href}
                          onClick={() => setMobileOpen(false)}
                          className={`flex-1 px-6 py-4 text-sm font-bold uppercase tracking-[0.06em] ${
                            active ? "text-[#0B6EFD]" : "text-[#0F172A]"
                          }`}
                        >
                          {item.label}
                        </Link>
                        <button
                          type="button"
                          aria-label="Expand Services"
                          aria-expanded={mobileServicesOpen}
                          onClick={() =>
                            setMobileServicesOpen((prev) => !prev)
                          }
                          className={`px-5 py-4 transition-colors cursor-pointer ${
                            active ? "text-[#0B6EFD]" : "text-slate-600"
                          }`}
                        >
                          <ChevronDown
                            className={`w-4 h-4 transition-transform duration-200 ${
                              mobileServicesOpen ? "rotate-180" : ""
                            }`}
                          />
                        </button>
                      </div>

                      {mobileServicesOpen && (
                        <div className="bg-[#F5F9FF]/75 px-6 py-3 space-y-2 border-t border-slate-100">
                          {SERVICE_DROPDOWN_ITEMS.map((sub) => {
                            const subActive = pathname === sub.href;
                            return (
                              <Link
                                key={sub.href}
                                href={sub.href}
                                onClick={() => setMobileOpen(false)}
                                className={`flex items-center justify-between py-2 text-xs font-semibold uppercase tracking-[0.05em] ${
                                  subActive
                                    ? "text-[#0B6EFD]"
                                    : "text-slate-700 hover:text-[#0B6EFD]"
                                }`}
                              >
                                <span>{sub.label}</span>
                                <ArrowRight className="w-3.5 h-3.5 text-slate-400" />
                              </Link>
                            );
                          })}
                          <Link
                            href="/services"
                            onClick={() => setMobileOpen(false)}
                            className="flex items-center justify-between pt-2 border-t border-blue-100/80 text-xs font-semibold uppercase tracking-[0.05em] text-slate-500 hover:text-[#0B6EFD]"
                          >
                            <span>All Services</span>
                            <ArrowRight className="w-3.5 h-3.5 text-slate-400" />
                          </Link>
                        </div>
                      )}
                    </div>
                  );
                }

                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className={`block px-6 py-4 text-sm font-bold uppercase tracking-[0.06em] transition-colors ${
                      active
                        ? "bg-[#EBF3FF] text-[#0B6EFD]"
                        : "text-[#0F172A] hover:bg-slate-50"
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </nav>

            {/* Drawer Bottom Sticky CTA */}
            <div className="p-5 border-t border-slate-100 bg-white shrink-0">
              <Link
                href="/contact"
                onClick={() => setMobileOpen(false)}
                className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-[#0B6EFD] hover:bg-[#0856CC] text-white text-xs sm:text-sm font-bold uppercase tracking-[0.08em] shadow-[0_10px_24px_rgba(11,110,253,0.28)] transition-all"
              >
                <span>Book a Demo</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
