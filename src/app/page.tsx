import { HeroSection } from "@/components/HeroSection";
import { MarqueeStripSection } from "@/components/MarqueeStripSection";
import { WhoWeServeSection } from "@/components/WhoWeServeSection";
import { ManageEducationSection } from "@/components/ManageEducationSection";
import { HowQodoWorksSection } from "@/components/HowQodoWorksSection";
import { ExplorePlatformSection } from "@/components/ExplorePlatformSection";
import { FaqSection } from "@/components/FaqSection";
import { FinalCtaSection } from "@/components/FinalCtaSection";
import { GsapSectionTextAnimator } from "@/components/GsapSectionTextAnimator";

export default function HomePage() {
  return (
    <GsapSectionTextAnimator>
      <HeroSection />
      <div className="relative z-10 bg-white shadow-[0_-22px_55px_rgba(15,23,42,0.14)]">
        <MarqueeStripSection />
        <WhoWeServeSection />
        <ManageEducationSection />
        <HowQodoWorksSection />
        <ExplorePlatformSection />
        <FaqSection />
        <FinalCtaSection />
      </div>
    </GsapSectionTextAnimator>
  );
}
