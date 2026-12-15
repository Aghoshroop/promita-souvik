import { ImageResponse } from "next/og";

export const alt = "Promita Ghosh & Souvik Chowdhuri — Shubho Bibaho | 25 January 2027";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

/**
 * WhatsApp & Open Graph sharing preview placeholder image rendered dynamically as PNG.
 */
export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: "#681714",
          backgroundImage:
            "radial-gradient(circle at 50% 45%, #811F1A 0%, #681714 75%)",
          color: "#F7F0DE",
          padding: "48px",
          position: "relative",
        }}
      >
        <div
          style={{
            position: "absolute",
            inset: "24px",
            border: "2px solid rgba(224, 188, 119, 0.65)",
            borderRadius: "20px",
            display: "flex",
          }}
        />
        <div
          style={{
            position: "absolute",
            inset: "34px",
            border: "1px solid rgba(196, 154, 82, 0.35)",
            borderRadius: "14px",
            display: "flex",
          }}
        />

        <div
          style={{
            fontSize: 22,
            letterSpacing: "0.28em",
            color: "#E0BC77",
            textTransform: "uppercase",
            marginBottom: "18px",
          }}
        >
          SHUBHO BIBAHO • TRADITIONAL BENGALI WEDDING
        </div>

        <div
          style={{
            fontSize: 74,
            fontWeight: 700,
            letterSpacing: "0.03em",
            color: "#F7F0DE",
            textAlign: "center",
            lineHeight: 1.15,
          }}
        >
          Promita &amp; Souvik
        </div>

        <div
          style={{
            fontSize: 28,
            color: "#EDE1C5",
            marginTop: "14px",
            letterSpacing: "0.08em",
          }}
        >
          GHOSH &amp; CHOWDHURI FAMILIES
        </div>

        <div
          style={{
            marginTop: "34px",
            padding: "12px 34px",
            borderRadius: "999px",
            border: "1.5px solid #E0BC77",
            backgroundColor: "rgba(52, 35, 29, 0.35)",
            fontSize: 26,
            letterSpacing: "0.14em",
            color: "#E0BC77",
          }}
        >
          25 JANUARY 2027
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
