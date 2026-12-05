import type { Metadata } from "next";
import { NOINDEX_METADATA } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Processor Portal",
  ...NOINDEX_METADATA,
};

export default function ProcessorGroupLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
