import { HeroSection } from "@/components/HeroSection";
import { WhoWeServeSection } from "@/components/WhoWeServeSection";
import { ManageEducationSection } from "@/components/ManageEducationSection";
import { HowQodoWorksSection } from "@/components/HowQodoWorksSection";
import { ExplorePlatformSection } from "@/components/ExplorePlatformSection";
import { FaqSection } from "@/components/FaqSection";
import { FinalCtaSection } from "@/components/FinalCtaSection";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <WhoWeServeSection />
      <ManageEducationSection />
      <HowQodoWorksSection />
      <ExplorePlatformSection />
      <FaqSection />
      <FinalCtaSection />
    </>
  );
}
