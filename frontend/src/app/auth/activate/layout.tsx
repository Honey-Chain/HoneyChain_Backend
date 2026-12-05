import type { Metadata } from "next";
import { NOINDEX_METADATA } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Activate Account",
  ...NOINDEX_METADATA,
};

export default function AuthActivateLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
