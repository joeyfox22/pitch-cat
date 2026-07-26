import { ImageResponse } from "next/og";

export const alt = "Pitch Cat $PITCH — The cat that stopped the game";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          position: "relative",
          overflow: "hidden",
          background: "#050505",
          color: "#f5f2e8",
          fontFamily: "Arial, sans-serif",
        }}
      >
        <div style={{ position: "absolute", inset: 0, display: "flex", background: "radial-gradient(circle at 78% 45%, #9b671f 0%, #20170b 22%, #050505 58%)" }} />
        <div style={{ position: "absolute", width: 620, height: 620, border: "3px solid rgba(245,200,76,.28)", borderRadius: 999, right: -30, bottom: -390, display: "flex" }} />
        <div style={{ position: "absolute", width: 330, height: 330, border: "18px solid #f5c84c", borderRadius: 999, right: 130, top: 128, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 180, fontWeight: 900, transform: "rotate(-8deg)" }}>
          PC
        </div>
        <div style={{ padding: "64px 70px", display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
          <div style={{ display: "flex", gap: 18, alignItems: "center", fontSize: 24 }}>
            <span style={{ width: 46, height: 8, background: "#f5c84c", display: "flex" }} />
            SOLANA MEMECOIN MASCOT
          </div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <span style={{ color: "#f5c84c", fontSize: 52, fontWeight: 800 }}>$PITCH</span>
            <span style={{ fontSize: 92, fontWeight: 900, letterSpacing: -5, lineHeight: 0.95 }}>PITCH CAT</span>
            <span style={{ fontSize: 34, marginTop: 22, color: "#d8d2c3" }}>The cat that stopped the game.</span>
          </div>
        </div>
      </div>
    ),
    size,
  );
}
