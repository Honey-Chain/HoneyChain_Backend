import type { Metadata } from "next";
import { createPageMetadata } from "@/lib/seo";

type Props = {
  params: Promise<{ batchId: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { batchId } = await params;
  const decodedBatchId = decodeURIComponent(batchId);

  return createPageMetadata({
    title: `Traceability Record — ${decodedBatchId}`,
    description: `Complete hive-to-jar harvest origin, lab certification, and supply-chain custody ledger for honey batch ${decodedBatchId}.`,
    path: `/traceability/${encodeURIComponent(decodedBatchId)}`,
  });
}

export default function TraceabilityBatchLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
