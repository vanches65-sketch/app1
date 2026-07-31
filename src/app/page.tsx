import { BenefitsSection } from "@/components/landing/benefits-section";
import { CatalogSection } from "@/components/landing/catalog-section";
import { FaqSection } from "@/components/landing/faq-section";
import { HeroSection } from "@/components/landing/hero-section";
import { PricingSection } from "@/components/landing/pricing-section";
import { SiteFooter } from "@/components/landing/site-footer";

export default function Home() {
  return (
    <main>
      <HeroSection />
      <BenefitsSection />
      <CatalogSection />
      <FaqSection />
      <PricingSection />
      <SiteFooter />
    </main>
  );
}
