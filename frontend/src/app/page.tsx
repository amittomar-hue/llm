import type { Metadata } from "next";
import { MarketingHeader } from "@/components/marketing/MarketingHeader";
import { Hero } from "@/components/marketing/Hero";
import { Metrics } from "@/components/marketing/Metrics";
import { Features } from "@/components/marketing/Features";
import { HowItWorks } from "@/components/marketing/HowItWorks";
import { UseCases } from "@/components/marketing/UseCases";
import { FAQ } from "@/components/marketing/FAQ";
import { FAQ_ITEMS } from "@/lib/faq-data";
import { CTASection } from "@/components/marketing/CTASection";
import { MarketingFooter } from "@/components/marketing/MarketingFooter";
import { JsonLd } from "@/components/JsonLd";

const SITE_URL = "https://llm-azure-tau.vercel.app";

export const metadata: Metadata = {
  title: "DMOOP — Enterprise Marketing Intelligence | AI for SEO, GEO, AEO & ABM",
  description:
    "DMOOP is the enterprise AI platform for the full marketing surface — SEO, Generative Engine Optimization (GEO), AI Engine Optimization (AEO), ABM, ad copy, and GTM strategy. Upload brand docs, create a Brand Agent, and get answers grounded in 130+ marketing topics refreshed every 6 hours.",
  alternates: { canonical: SITE_URL },
  openGraph: {
    title: "DMOOP — Enterprise Marketing Intelligence",
    description:
      "AI for the full marketing surface — SEO, GEO, AEO, ABM, ad copy, GTM strategy. Brand-grounded intelligence refreshed every 6 hours.",
    url: SITE_URL,
  },
};

function buildStructuredData() {
  const org = {
    "@type": "Organization",
    "@id": `${SITE_URL}/#organization`,
    name: "DMOOP",
    url: SITE_URL,
    logo: `${SITE_URL}/icon.png`,
    description:
      "DMOOP is an enterprise AI platform for marketing intelligence, covering SEO, GEO, AEO, ABM, ad copy, and GTM strategy.",
  };

  const website = {
    "@type": "WebSite",
    "@id": `${SITE_URL}/#website`,
    url: SITE_URL,
    name: "DMOOP",
    publisher: { "@id": `${SITE_URL}/#organization` },
  };

  const app = {
    "@type": "SoftwareApplication",
    "@id": `${SITE_URL}/#application`,
    name: "DMOOP",
    applicationCategory: "BusinessApplication",
    operatingSystem: "Web",
    url: SITE_URL,
    description:
      "Enterprise AI platform for marketing intelligence. Covers SEO content strategy, Generative Engine Optimization (GEO), AI Engine Optimization (AEO), Account-Based Marketing (ABM), ad copy generation, and GTM strategy — all grounded in your brand voice and real-time market data.",
    featureList: [
      "Brand Voice Intelligence",
      "Competitive Intelligence (130+ topics, 6-hour refresh)",
      "Multi-Model AI Engine (5 specialized tiers)",
      "CRM Integration (HubSpot, Zoho)",
      "Developer API",
      "SEO Content Strategy",
      "Generative Engine Optimization (GEO)",
      "AI Engine Optimization (AEO)",
      "Account-Based Marketing (ABM)",
      "Ad Copy Generation",
      "GTM Strategy & Positioning",
    ],
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "USD",
      description: "Free tier available",
    },
  };

  const faq = {
    "@type": "FAQPage",
    "@id": `${SITE_URL}/#faq`,
    mainEntity: FAQ_ITEMS.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };

  const breadcrumb = {
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: SITE_URL,
      },
    ],
  };

  return {
    "@context": "https://schema.org",
    "@graph": [org, website, app, faq, breadcrumb],
  };
}

export default function MarketingPage() {
  const structuredData = buildStructuredData();

  return (
    <>
      <JsonLd data={structuredData} />
      <MarketingHeader />
      <main>
        <Hero />
        <Metrics />
        <Features />
        <HowItWorks />
        <UseCases />
        <FAQ />
        <CTASection />
      </main>
      <MarketingFooter />
    </>
  );
}
