import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/seo";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: ["/", "/about", "/verify", "/verify/*", "/traceability/*"],
        disallow: [
          "/farmer/",
          "/lab/",
          "/processor/",
          "/distributor/",
          "/transporter/",
          "/authority/",
          "/organization/",
          "/auth/",
          "/activate",
          "/api/",
          "/health",
        ],
      },
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  };
}
