import type { Metadata } from "next";
import { NOINDEX_METADATA } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Laboratory Portal",
  ...NOINDEX_METADATA,
};

export default function LabGroupLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
