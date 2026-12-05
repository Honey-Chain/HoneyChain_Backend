import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

export const OG_IMAGE_SIZE = {
  width: 1200,
  height: 630,
};

export async function createHoneyChainOgImage() {
  let logoDataUrl: string | null = null;
  try {
    const logoBuffer = await readFile(
      join(process.cwd(), "public/images/logo/logo.png")
    );
    logoDataUrl = `data:image/png;base64,${logoBuffer.toString("base64")}`;
  } catch {
    logoDataUrl = null;
  }

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px 72px",
          background:
            "linear-gradient(135deg, #f8f1df 0%, #f3e4bc 55%, #ebd292 100%)",
          color: "#211a12",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "18px" }}>
            {logoDataUrl ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={logoDataUrl}
                alt="HoneyChain Logo"
                width={64}
                height={64}
                style={{ objectFit: "contain" }}
              />
            ) : null}
            <span
              style={{
                fontSize: "34px",
                fontWeight: 700,
                letterSpacing: "-0.02em",
                color: "#4a2e12",
              }}
            >
              HoneyChain
            </span>
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              padding: "10px 22px",
              borderRadius: "9999px",
              background: "#4a2e12",
              color: "#f8f1df",
              fontSize: "18px",
              fontWeight: 600,
              letterSpacing: "0.06em",
            }}
          >
            HIVE · DATA · TRUST
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              fontSize: "64px",
              fontWeight: 800,
              lineHeight: 1.05,
              letterSpacing: "-0.03em",
              color: "#211a12",
            }}
          >
            <span>Verified Honey,</span>
            <span style={{ color: "#b77e0a" }}>From Hive to Jar.</span>
          </div>

          <div
            style={{
              fontSize: "26px",
              lineHeight: 1.4,
              color: "#4a2e12",
              maxWidth: "920px",
            }}
          >
            IoT hive telemetry, AI colony health diagnostics, certified lab
            assays, and Ethereum Sepolia provenance for every batch.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "2px solid rgba(74, 46, 18, 0.16)",
            paddingTop: "24px",
            fontSize: "20px",
            color: "#4a2e12",
          }}
        >
          <span>Ministry of MSME · KVIC Honey Mission</span>
          <span style={{ fontWeight: 700 }}>www.honeychain.in</span>
        </div>
      </div>
    ),
    {
      ...OG_IMAGE_SIZE,
    }
  );
}
