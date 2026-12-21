import { Hero } from "@/components/sections/Hero";
import { LiveTaskDeck } from "@/components/sections/LiveTaskDeck";
import { TeamChatPreview } from "@/components/sections/TeamChatPreview";
import { ServiceBento } from "@/components/sections/ServiceBento";
import { IntegrationOrbits } from "@/components/sections/IntegrationOrbits";
import { HowItWorksStack } from "@/components/sections/HowItWorksStack";
import { FeaturedProjects } from "@/components/sections/FeaturedProjects";
import { SectorTabs } from "@/components/sections/SectorTabs";
import { SecurityAndCollab } from "@/components/sections/SecurityAndCollab";
import { TestimonialsSection } from "@/components/sections/TestimonialsSection";
import { FaqAccordion } from "@/components/sections/FaqAccordion";
import { PricingPlans, Guarantees } from "@/components/sections/OffersSections";
import { CtaCard } from "@/components/sections/CtaCard";
import { faq } from "@/content/site";
import { faqJsonLd, jsonLdString, organizationJsonLd } from "@/lib/seo";

export default function HomePage() {
  return (
    <>
      {/* JSON-LD (skill seo-nextjs §4) : Organization + ProfessionalService + FAQPage.
          Données 100 % internes (src/content) — jamais d'entrée utilisateur. */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLdString(organizationJsonLd()) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLdString(faqJsonLd(faq)) }}
      />
      <Hero />
      <Guarantees />
      <LiveTaskDeck />
      <TeamChatPreview />
      <ServiceBento />
      <IntegrationOrbits />
      <HowItWorksStack />
      <FeaturedProjects />
      <SectorTabs />
      <PricingPlans />
      <SecurityAndCollab />
      <TestimonialsSection />
      <FaqAccordion />
      <CtaCard />
    </>
  );
}
