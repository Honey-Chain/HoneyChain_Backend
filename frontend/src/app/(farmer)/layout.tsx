import type { Metadata } from "next";
import { NOINDEX_METADATA } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Beekeeper Portal",
  ...NOINDEX_METADATA,
};

export default function FarmerGroupLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
