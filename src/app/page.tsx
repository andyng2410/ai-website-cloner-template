import { AffiliateSection } from "@/components/AffiliateSection";
import { FaqSection } from "@/components/FaqSection";
import { FeaturesSection } from "@/components/FeaturesSection";
import { FinalCtaSection } from "@/components/FinalCtaSection";
import { Footer } from "@/components/Footer";
import { HeroSection } from "@/components/HeroSection";
import { HowItWorksSection } from "@/components/HowItWorksSection";
import { Navbar } from "@/components/Navbar";
import { PricingSection } from "@/components/PricingSection";

export default function Home() {
  return (
    <div className="min-h-screen bg-[#f3efe8] font-sans selection:bg-[#ffcdc2]">
      <Navbar />
      <div className="max-w-7xl mx-auto">
        <HeroSection />
        <FeaturesSection />
        <HowItWorksSection />
        <PricingSection />
        <AffiliateSection />
        <FaqSection />
        <FinalCtaSection />
        <Footer />
      </div>
    </div>
  );
}
