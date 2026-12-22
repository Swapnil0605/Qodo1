import type { Metadata } from "next";
import { COMPANY } from "@/data/qodo";
import {
  LegalPageLayout,
  type LegalSection,
} from "@/components/LegalPageLayout";

export const metadata: Metadata = {
  title: `Terms of Service | ${COMPANY.brandName}`,
  description: `Review the Terms of Service governing Qodo cloud education management software and onboarding services by ${COMPANY.parentCompany}.`,
};

const TERMS_SECTIONS: LegalSection[] = [
  {
    id: "acceptance",
    number: "01",
    title: "Acceptance of Terms",
    paragraphs: [
      `These Terms of Service govern access to and use of the Qodo website, cloud education management software and onboarding services provided by ${COMPANY.parentCompany}.`,
      "By browsing this website, requesting a demonstration or activating an institutional Qodo subscription, you agree to be bound by these Terms on behalf of yourself or the institution you represent.",
    ],
  },
  {
    id: "platform-scope",
    number: "02",
    title: "Platform Scope & Service Models",
    paragraphs: [
      "Qodo delivers cloud based campus management workflows for preschools, daycares, K12 schools, colleges and multi campus groups, including admissions, student records, attendance, fee management, academics, parent communication, reporting and digital certificates.",
    ],
    bullets: [
      "Ready Made Version: Pre structured standard workflows configured for quick launch.",
      "Customised Service: Tailored batch structures, degree streams, fee slabs, certificate layouts and role permissions configured around your institution's processes.",
    ],
  },
  {
    id: "institution-responsibilities",
    number: "03",
    title: "Institutional & User Responsibilities",
    paragraphs: [
      "Subscribing institutions remain responsible for administering their workspace in accordance with applicable educational rules and privacy laws:",
    ],
    bullets: [
      "Assigning accurate user roles and permission levels to principals, administrators, faculty, staff and parents.",
      "Verifying the accuracy of student directories, fee schedules and academic notices entered into the platform.",
      "Keeping login credentials confidential and notifying our support team promptly if unauthorized access is suspected.",
    ],
  },
  {
    id: "acceptable-use",
    number: "04",
    title: "Acceptable Use",
    paragraphs: [
      "You agree to use Qodo solely for lawful educational and administrative management purposes. Users must not:",
    ],
    bullets: [
      "Attempt to probe, bypass or interfere with workspace isolation, authentication checks or platform security.",
      "Upload malicious files, automated scraping scripts or unlawful content onto the platform.",
      "Reproduce, resell or sublicense Qodo software outside an authorized institutional agreement.",
    ],
  },
  {
    id: "onboarding-support",
    number: "05",
    title: "Onboarding, Training & Support",
    paragraphs: [
      `${COMPANY.parentCompany} provides guided roster migration, initial setup and hands on staff training according to the subscription tier or onboarding plan selected by your institution.`,
      `Standard technical support is available ${COMPANY.hours} through ${COMPANY.email} and our listed business enquiry phone numbers.`,
    ],
  },
  {
    id: "intellectual-property",
    number: "06",
    title: "Intellectual Property Rights",
    paragraphs: [
      `All rights, title and interest in the Qodo software architecture, brand marks, interface design and product documentation remain the intellectual property of ${COMPANY.parentCompany}.`,
      "Each institution retains full ownership of the student records, academic content, fee histories and certificates created or uploaded within its own workspace.",
    ],
  },
  {
    id: "changes-updates",
    number: "07",
    title: "Service & Terms Updates",
    paragraphs: [
      "We continuously improve Qodo with new capabilities and refinements. We may update these Terms of Service periodically to reflect product updates or operational requirements, with the latest effective date displayed at the top of this page.",
    ],
  },
  {
    id: "terms-contact",
    number: "08",
    title: "Contact Information",
    paragraphs: [
      `Questions regarding these Terms of Service, institutional agreements or support scope may be directed to ${COMPANY.parentCompany} at ${COMPANY.email} or by mail to ${COMPANY.address.full}.`,
    ],
  },
];

export default function TermsPage() {
  return (
    <LegalPageLayout
      badgeLabel="Terms of Service"
      badgeIcon="terms"
      title="Terms of Service"
      subtitle={`Service guidelines, workspace responsibilities and support commitments for institutions using Qodo by ${COMPANY.parentCompany}.`}
      lastUpdated="December 2026"
      sections={TERMS_SECTIONS}
      alternateLink={{ label: "Privacy Policy", href: "/privacy-policy" }}
    />
  );
}
