import type { Metadata } from "next";
import { COMPANY } from "@/data/qodo";
import {
  LegalPageLayout,
  type LegalSection,
} from "@/components/LegalPageLayout";

export const metadata: Metadata = {
  title: `Privacy Policy | ${COMPANY.brandName}`,
  description: `Learn how ${COMPANY.parentCompany} protects institutional, student, faculty and enquiry information on Qodo.`,
};

const PRIVACY_SECTIONS: LegalSection[] = [
  {
    id: "overview",
    number: "01",
    title: "Overview & Scope",
    paragraphs: [
      `${COMPANY.parentCompany} ("Qodo", "we", "our") respects the privacy of educational institutions, administrators, teachers, faculty, students, parents and website visitors.`,
      "This Privacy Policy explains how information is collected, handled and safeguarded when you browse our website, submit a demo enquiry or operate an institutional workspace on the Qodo cloud platform.",
    ],
  },
  {
    id: "information-collected",
    number: "02",
    title: "Information We Collect",
    paragraphs: [
      "We only collect information required to respond to your enquiries and provide education management services to your institution:",
    ],
    bullets: [
      "Website Enquiry Information: Full name, work or institutional email address, optional phone number, institution name, institution type and your submitted message.",
      "Institutional Workspace Records: Student profiles, admissions records, attendance logs, academic schedules, fee payment records, daily child observations, digital certificates and parent communication updates uploaded by authorized campus staff.",
      "Support Communication: Details shared during onboarding, roster migration or technical assistance via email or phone.",
    ],
  },
  {
    id: "how-we-use",
    number: "03",
    title: "How We Use Information",
    paragraphs: [
      "Information is processed strictly to deliver and support Qodo software workflows for your campus:",
    ],
    bullets: [
      "Setting up preschool, K12 school and college workspaces with requested batch, department and fee configurations.",
      "Responding to demo requests, pricing enquiries and ongoing customer support requests.",
      "Enabling secure portal access for principals, administrators, teachers, staff and parents.",
      "Maintaining platform stability, resolving technical bugs and preventing unauthorized access.",
    ],
  },
  {
    id: "data-ownership",
    number: "04",
    title: "Institutional Data Ownership",
    paragraphs: [
      "Every preschool, school, college or campus group using Qodo retains full ownership and control over the student, staff, parent and financial records managed in its workspace.",
      `${COMPANY.parentCompany} does not sell, rent or trade student, family or institutional personal information to third party advertisers or external brokers.`,
    ],
  },
  {
    id: "access-controls",
    number: "05",
    title: "Role Based Access & Security",
    paragraphs: [
      "Inside the Qodo platform, data visibility is structured around role based access permissions configured with your institution.",
    ],
    bullets: [
      "Principals, administrators, teachers, faculty and parents each receive scoped login views tailored to their responsibilities.",
      "Institutions control who can view or update student directories, fee analytics, attendance logs and certificate issuance.",
    ],
  },
  {
    id: "website-forms",
    number: "06",
    title: "Website Forms & Third Party Services",
    paragraphs: [
      "Enquiry forms submitted through our Contact page are delivered to our commercial team inbox using FormSubmit solely so our team can schedule demos and answer questions.",
      "Our Contact page embeds Google Maps to display our Pune office location cleanly. Interacting with the embedded map is subject to Google's standard privacy practices.",
    ],
  },
  {
    id: "retention-rights",
    number: "07",
    title: "Data Retention & Institutional Requests",
    paragraphs: [
      "Website enquiry submissions are retained only as long as reasonably necessary to fulfill follow ups or satisfy legal obligations.",
      "Parents or students seeking updates or corrections to academic or attendance records should contact their school or college administrator directly, as the institution controls those records. Authorized institution leads may email us for workspace exports or removal assistance.",
    ],
  },
  {
    id: "privacy-contact",
    number: "08",
    title: "Contact for Privacy Enquiries",
    paragraphs: [
      `If you have questions regarding this Privacy Policy or how Qodo handles institutional data, please reach out to ${COMPANY.parentCompany} at ${COMPANY.email} or write to ${COMPANY.address.full}.`,
    ],
  },
];

export default function PrivacyPolicyPage() {
  return (
    <LegalPageLayout
      badgeLabel="Privacy Policy"
      badgeIcon="privacy"
      title="Privacy Policy"
      subtitle="Clear commitments on how Qodo protects website enquiries, institutional workspaces and student or parent records."
      lastUpdated="December 2026"
      sections={PRIVACY_SECTIONS}
      alternateLink={{ label: "Terms of Service", href: "/terms" }}
    />
  );
}
