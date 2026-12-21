"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, Calendar, ChevronDown } from "lucide-react";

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
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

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
          className="hidden md:flex items-center gap-7 lg:gap-9"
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
                      className={`relative py-1.5 text-[16px] lg:text-[17px] font-medium transition-colors ${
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
                    <div className="absolute left-0 top-full pt-2 w-60 z-50">
                      <div className="rounded-2xl bg-white border border-slate-200/90 shadow-[0_18px_44px_rgba(15,23,42,0.12)] py-2 px-2 space-y-0.5">
                        {SERVICE_DROPDOWN_ITEMS.map((sub) => {
                          const subActive = pathname === sub.href;
                          return (
                            <Link
                              key={sub.href}
                              href={sub.href}
                              onClick={() => setServicesOpen(false)}
                              className={`block px-3.5 py-2.5 rounded-xl text-sm font-semibold transition-colors ${
                                subActive
                                  ? "bg-[#EBF3FF] text-[#0B6EFD]"
                                  : "text-slate-800 hover:bg-[#F5F9FF] hover:text-[#0B6EFD]"
                              }`}
                            >
                              {sub.label}
                            </Link>
                          );
                        })}
                        <div className="my-1 border-t border-slate-100" />
                        <Link
                          href="/services"
                          onClick={() => setServicesOpen(false)}
                          className="block px-3.5 py-2 rounded-xl text-xs font-semibold text-slate-500 hover:bg-[#F5F9FF] hover:text-[#0B6EFD] transition-colors"
                        >
                          All Services Overview
                        </Link>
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
                className={`relative py-1.5 text-[16px] lg:text-[17px] font-medium transition-colors ${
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
        <div className="hidden md:flex items-center shrink-0">
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#0B6EFD] hover:bg-[#0856CC] text-white text-[16px] font-semibold shadow-[0_8px_22px_rgba(11,110,253,0.25)] transition-all"
          >
            <Calendar className="w-[17px] h-[17px]" />
            <span>Book a Demo</span>
          </Link>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen(!mobileOpen)}
          className="md:hidden p-2 rounded-lg text-slate-900 hover:bg-slate-100 transition-colors"
          aria-label="Toggle Menu"
        >
          {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="md:hidden mt-2 rounded-2xl bg-white border border-slate-200 px-4 py-4 space-y-2 shadow-xl">
          {NAV_LINKS.map((item) => {
            const isServices = item.href === "/services";
            const active = isServices
              ? pathname === "/services" || pathname.startsWith("/services/")
              : pathname === item.href;

            if (isServices) {
              return (
                <div key={item.href} className="space-y-1">
                  <div className="flex items-center justify-between">
                    <Link
                      href={item.href}
                      className={`flex-1 px-3 py-2.5 rounded-lg text-base font-medium ${
                        active
                          ? "bg-[#EBF3FF] text-[#0B6EFD] font-semibold"
                          : "text-slate-800 hover:bg-slate-50"
                      }`}
                    >
                      {item.label}
                    </Link>
                    <button
                      type="button"
                      aria-label="Expand Services"
                      aria-expanded={mobileServicesOpen}
                      onClick={() => setMobileServicesOpen((prev) => !prev)}
                      className="p-2.5 rounded-lg text-slate-700 hover:bg-slate-50"
                    >
                      <ChevronDown
                        className={`w-4 h-4 transition-transform duration-200 ${
                          mobileServicesOpen ? "rotate-180" : ""
                        }`}
                      />
                    </button>
                  </div>

                  {mobileServicesOpen && (
                    <div className="pl-4 space-y-1 border-l-2 border-blue-100 ml-3">
                      {SERVICE_DROPDOWN_ITEMS.map((sub) => {
                        const subActive = pathname === sub.href;
                        return (
                          <Link
                            key={sub.href}
                            href={sub.href}
                            className={`block px-3 py-2 rounded-lg text-sm font-medium ${
                              subActive
                                ? "bg-[#EBF3FF] text-[#0B6EFD] font-semibold"
                                : "text-slate-700 hover:bg-slate-50"
                            }`}
                          >
                            {sub.label}
                          </Link>
                        );
                      })}
                    </div>
                  )}
                </div>
              );
            }

            return (
              <Link
                key={item.href}
                href={item.href}
                className={`block px-3 py-2.5 rounded-lg text-base font-medium ${
                  active
                    ? "bg-[#EBF3FF] text-[#0B6EFD] font-semibold"
                    : "text-slate-800 hover:bg-slate-50"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
          <div className="pt-2">
            <Link
              href="/contact"
              className="w-full inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-[#0B6EFD] text-white text-base font-semibold"
            >
              <Calendar className="w-4 h-4" />
              <span>Book a Demo</span>
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
