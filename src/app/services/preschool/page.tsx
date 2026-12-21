import type { Metadata } from "next";
import { SERVICE_PAGES } from "@/data/servicePages";
import { ServiceDetailView } from "@/components/ServiceDetailView";

const content = SERVICE_PAGES.preschool;

export const metadata: Metadata = {
  title: content.metaTitle,
  description: content.metaDescription,
};

export default function PreschoolServicePage() {
  return <ServiceDetailView content={content} />;
}
