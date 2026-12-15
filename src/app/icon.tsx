import { ImageResponse } from "next/og";

export const size = {
  width: 64,
  height: 64,
};
export const contentType = "image/png";

/**
 * Heritage wedding emblem favicon placeholder.
 */
export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: "#811F1A",
          borderRadius: "14px",
          border: "2px solid #E0BC77",
          color: "#F7F0DE",
          fontSize: 22,
          fontWeight: 700,
          letterSpacing: "0.02em",
        }}
      >
        P×S
      </div>
    ),
    {
      ...size,
    }
  );
}
