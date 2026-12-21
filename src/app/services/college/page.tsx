import type { Metadata } from "next";
import { SERVICE_PAGES } from "@/data/servicePages";
import { ServiceDetailView } from "@/components/ServiceDetailView";

const content = SERVICE_PAGES.college;

export const metadata: Metadata = {
  title: content.metaTitle,
  description: content.metaDescription,
};

export default function CollegeServicePage() {
  return <ServiceDetailView content={content} />;
}
