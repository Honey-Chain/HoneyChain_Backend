import type { Metadata } from "next";
import { NOINDEX_METADATA } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Authority Portal",
  ...NOINDEX_METADATA,
};

export default function AuthorityGroupLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
