import type { Metadata } from "next";
import { NOINDEX_METADATA } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Distributor Portal",
  ...NOINDEX_METADATA,
};

export default function DistributorGroupLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
