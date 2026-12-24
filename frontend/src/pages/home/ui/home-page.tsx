import { AmbientOrbs } from "@/src/shared/ui/ambient-orbs";
import { SiteHeader } from "@/src/widgets/site-header";
import { HeroSection } from "@/src/widgets/hero-section";
import { ServicesSection } from "@/src/widgets/services-section";
import { CallBanner } from "@/src/widgets/call-banner";
import { SiteFooter } from "@/src/widgets/site-footer";

export default function HomePage() {
  return (
    <>
      <AmbientOrbs />
      <SiteHeader />
      <main>
        <HeroSection />
        <ServicesSection />
        <CallBanner />
      </main>
      <SiteFooter />
    </>
  );
}
