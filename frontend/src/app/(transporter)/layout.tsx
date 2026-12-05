import type { Metadata } from "next";
import { NOINDEX_METADATA } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Transporter Portal",
  ...NOINDEX_METADATA,
};

export default function TransporterGroupLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
