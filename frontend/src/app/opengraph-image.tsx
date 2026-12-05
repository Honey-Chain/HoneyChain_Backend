import { createHoneyChainOgImage, OG_IMAGE_SIZE } from "@/lib/og-image";

export const alt =
  "HoneyChain — Verified Honey Traceability and Smart Beekeeping Platform";
export const size = OG_IMAGE_SIZE;
export const contentType = "image/png";

export default async function OpenGraphImage() {
  return createHoneyChainOgImage();
}
