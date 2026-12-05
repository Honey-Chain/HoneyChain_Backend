import type { Metadata } from "next";

export const SITE_NAME = "HoneyChain";
export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://www.honeychain.in"
).replace(/\/+$/, "");

export const DEFAULT_TITLE = "HoneyChain — Verified Honey, From Hive to Jar";
export const DEFAULT_DESCRIPTION =
  "Blockchain-based honey traceability and smart beekeeping management powered by IoT hive telemetry, AI colony health diagnostics, and Ethereum Sepolia provenance.";
export const OG_IMAGE_ALT =
  "HoneyChain — Verified Honey Traceability and Smart Beekeeping Platform";

export const SITE_KEYWORDS = [
  "HoneyChain",
  "honey traceability",
  "blockchain honey verification",
  "smart beekeeping",
  "IoT beehive monitoring",
  "AI colony health",
  "honey authenticity QR verification",
  "KVIC Honey Mission",
  "Ministry of MSME",
  "Ethereum Sepolia traceability",
  "pure honey certification",
  "apiculture supply chain",
];

export const NOINDEX_METADATA: Metadata = {
  robots: {
    index: false,
    follow: false,
    nocache: true,
    googleBot: {
      index: false,
      follow: false,
    },
  },
};

interface PageMetadataOptions {
  title?: string;
  absoluteTitle?: string;
  description: string;
  path: string;
}

export function createPageMetadata({
  title,
  absoluteTitle,
  description,
  path,
}: PageMetadataOptions): Metadata {
  const fullTitle = absoluteTitle ?? (title ? `${title} | ${SITE_NAME}` : DEFAULT_TITLE);

  return {
    title: absoluteTitle ? { absolute: absoluteTitle } : title,
    description,
    alternates: {
      canonical: path,
    },
    openGraph: {
      type: "website",
      locale: "en_IN",
      url: path,
      siteName: SITE_NAME,
      title: fullTitle,
      description,
      images: [
        {
          url: "/opengraph-image",
          width: 1200,
          height: 630,
          alt: OG_IMAGE_ALT,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [
        {
          url: "/twitter-image",
          width: 1200,
          height: 630,
          alt: OG_IMAGE_ALT,
        },
      ],
    },
  };
}
