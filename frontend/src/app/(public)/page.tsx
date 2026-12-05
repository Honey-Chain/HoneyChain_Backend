import type { Metadata } from "next";
import Header from "@/components/layout/Header";
import Hero from "@/components/landing/Hero";
import HiveToJar from "@/components/landing/HiveToJar";
import TrustFeatures from "@/components/landing/TrustFeatures";
import ColonyMap from "@/components/landing/ColonyMap";
import ExploreRoles from "@/components/landing/ExploreRoles";
import Footer from "@/components/landing/Footer";
import ScrollBee from "@/components/landing/ScrollBee";
import {
  createPageMetadata,
  DEFAULT_DESCRIPTION,
  DEFAULT_TITLE,
  SITE_NAME,
  SITE_URL,
} from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  absoluteTitle: DEFAULT_TITLE,
  description: DEFAULT_DESCRIPTION,
  path: "/",
});

const appJsonLd = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: SITE_NAME,
  applicationCategory: "BusinessApplication",
  operatingSystem: "Web",
  url: SITE_URL,
  description: DEFAULT_DESCRIPTION,
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "INR",
  },
};

export default function LandingPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(appJsonLd),
        }}
      />
      <ScrollBee />
      <Header />
      <main>
        <Hero />
        <HiveToJar />
        <TrustFeatures />
        <ColonyMap />
        <ExploreRoles />
      </main>
      <Footer />
    </>
  );
}
