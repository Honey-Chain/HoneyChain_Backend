import type { Metadata } from "next";
import { createPageMetadata } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "Verify Your Honey",
  description:
    "Enter a HoneyChain Batch ID or scan a jar QR code to verify floral origin, laboratory purity certification, and Ethereum Sepolia custody records.",
  path: "/verify",
});

export default function VerifyLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
