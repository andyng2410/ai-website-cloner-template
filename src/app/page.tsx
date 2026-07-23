import { Hero } from "@/components/Hero";
import { DemoPreview } from "@/components/DemoPreview";
import { UpdateShowcase } from "@/components/UpdateShowcase";
import { Features } from "@/components/Features";
import { Pricing } from "@/components/Pricing";
import { Faq } from "@/components/Faq";
import { Contact } from "@/components/Contact";
import { SiteFooter } from "@/components/SiteFooter";

export default function Home() {
  return (
    <>
      <Hero />
      <DemoPreview />
      <UpdateShowcase />
      <Features />
      <Pricing />
      <Faq />
      <Contact />
      <SiteFooter />
    </>
  );
}
