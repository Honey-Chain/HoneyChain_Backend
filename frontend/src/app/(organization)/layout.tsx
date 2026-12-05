import type { Metadata } from "next";
import { NOINDEX_METADATA } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Organization Portal",
  ...NOINDEX_METADATA,
};

export default function OrganizationGroupLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
