import { ImageResponse } from "next/og";

export const alt = "Nathaniel — Design & Development";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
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
            "radial-gradient(ellipse at 50% 80%, #4a1218 0%, #120b0d 60%, #0d0b0c 100%)",
          color: "#eee7e2",
        }}
      >
        <div style={{ display: "flex", fontSize: 28, letterSpacing: 6, color: "#b6a49c" }}>
          INDEPENDENT DESIGN &amp; DEVELOPMENT
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div
            style={{
              display: "flex",
              fontSize: 220,
              lineHeight: 0.9,
              fontWeight: 800,
              letterSpacing: -4,
              color: "#c94d37",
            }}
          >
            NATHANIEL
          </div>
          <div style={{ display: "flex", fontSize: 44, color: "#d9bfa3", marginTop: 12 }}>
            Building ideas into digital reality.
          </div>
        </div>
      </div>
    ),
    size,
  );
}
