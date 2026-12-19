import Link from "next/link";
import { Mail, Phone, MapPin, Instagram, Linkedin } from "lucide-react";
import { COMPANY } from "@/data/qodo";

const FOOTER_LINK_CLASS =
  "relative inline-block py-0.5 text-slate-400 hover:text-white transition-colors after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[2px] after:w-full after:origin-left after:scale-x-0 hover:after:scale-x-100 after:bg-[#FBBF24] after:rounded-full after:transition-transform after:duration-200";

export function Footer() {
  return (
    <footer className="bg-[#091834] text-slate-300 border-t border-white/10">
      <div className="w-full px-6 sm:px-12 lg:px-24 pt-12 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
          {/* Brand & Parent Company */}
          <div className="lg:col-span-4 space-y-4">
            <Link href="/" className="inline-flex items-center">
              <img
                src="/media/images/logo_footer.png"
                alt="Qodo Education Management Logo"
                className="h-16 sm:h-20 w-auto object-contain"
              />
            </Link>
            <p className="text-sm text-slate-400 leading-relaxed max-w-sm">
              Empowering preschools, schools and colleges with intelligent education management solutions.
            </p>
            <p className="text-xs text-blue-300 font-medium">
              An education-management platform by {COMPANY.parentCompany}
            </p>
            {/* Social Links */}
            <div className="flex items-center gap-3 pt-1">
              <a
                href="https://www.instagram.com/qirotechinnovation?evlk=amE5M3liejNoYTZm"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Qiro Tech Innovation on Instagram"
                className="w-9 h-9 rounded-full bg-white/10 hover:bg-[#0B6EFD] border border-white/15 hover:border-[#FBBF24] text-slate-200 hover:text-white flex items-center justify-center transition-all"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href="https://www.linkedin.com/company/qiro-tech-innovation-pvt-ltd/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Qiro Tech Innovation on LinkedIn"
                className="w-9 h-9 rounded-full bg-white/10 hover:bg-[#0B6EFD] border border-white/15 hover:border-[#FBBF24] text-slate-200 hover:text-white flex items-center justify-center transition-all"
              >
                <Linkedin className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="text-xs font-bold uppercase tracking-wider text-white">
              Quick Links
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link href="/" className={FOOTER_LINK_CLASS}>
                  Home
                </Link>
              </li>
              <li>
                <Link href="/about" className={FOOTER_LINK_CLASS}>
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/product" className={FOOTER_LINK_CLASS}>
                  Product
                </Link>
              </li>
              <li>
                <Link href="/services" className={FOOTER_LINK_CLASS}>
                  Services
                </Link>
              </li>
              <li>
                <Link href="/contact" className={FOOTER_LINK_CLASS}>
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Platform & Institutions */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="text-xs font-bold uppercase tracking-wider text-white">
              Platform
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link href="/#who-we-serve" className={FOOTER_LINK_CLASS}>
                  Who We Serve
                </Link>
              </li>
              <li>
                <Link href="/#platform-features" className={FOOTER_LINK_CLASS}>
                  Core Features
                </Link>
              </li>
              <li>
                <Link href="/#how-qodo-works" className={FOOTER_LINK_CLASS}>
                  How Qodo Works
                </Link>
              </li>
              <li>
                <Link href="/#explore-platform" className={FOOTER_LINK_CLASS}>
                  Demo Video
                </Link>
              </li>
              <li>
                <Link href="/#faq" className={FOOTER_LINK_CLASS}>
                  FAQ
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact & Pune HQ */}
          <div className="lg:col-span-4 space-y-4">
            <h3 className="text-xs font-bold uppercase tracking-wider text-white">
              Contact Us
            </h3>
            <div className="space-y-3 text-sm text-slate-400">
              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#FBBF24] shrink-0" />
                <a href={`mailto:${COMPANY.email}`} className={FOOTER_LINK_CLASS}>
                  {COMPANY.email}
                </a>
              </div>

              <div className="flex items-start gap-2.5">
                <Phone className="w-4 h-4 text-[#FBBF24] shrink-0 mt-1" />
                <div className="flex flex-wrap gap-x-4 gap-y-1">
                  {COMPANY.phones.map((phone) => (
                    <a
                      key={phone}
                      href={`tel:${phone.replace(/\s+/g, "")}`}
                      className={FOOTER_LINK_CLASS}
                    >
                      {phone}
                    </a>
                  ))}
                </div>
              </div>

              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#FBBF24] shrink-0 mt-1" />
                <address className="not-italic text-xs leading-relaxed text-slate-400">
                  {COMPANY.address.company}
                  <br />
                  {COMPANY.address.full}
                </address>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Copyright & Legal Bar */}
        <div className="mt-10 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>{COMPANY.legalCopyright}</p>
          <div className="flex items-center gap-6">
            <Link href="/privacy-policy" className={FOOTER_LINK_CLASS}>
              Privacy Policy
            </Link>
            <Link href="/terms" className={FOOTER_LINK_CLASS}>
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
