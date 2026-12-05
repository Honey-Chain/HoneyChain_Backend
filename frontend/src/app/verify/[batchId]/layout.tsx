import type { Metadata } from "next";
import { createPageMetadata } from "@/lib/seo";

type Props = {
  params: Promise<{ batchId: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { batchId } = await params;
  const decodedBatchId = decodeURIComponent(batchId);

  return createPageMetadata({
    title: `Verify Batch ${decodedBatchId}`,
    description: `Public provenance, lab quality certification, and Ethereum Sepolia traceability verification for honey batch ${decodedBatchId}.`,
    path: `/verify/${encodeURIComponent(decodedBatchId)}`,
  });
}

export default function VerifyBatchLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
