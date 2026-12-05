import type { Metadata } from "next";
import { createPageMetadata } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "Register Organization",
  description:
    "Register your beekeeping cooperative, testing laboratory, processing facility, or cold-chain distributor on the HoneyChain network.",
  path: "/register",
});

export default function RegisterLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
