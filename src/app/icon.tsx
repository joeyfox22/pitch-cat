import { ImageResponse } from "next/og";

export const size = { width: 64, height: 64 };
export const contentType = "image/png";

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
          borderRadius: "50%",
          border: "5px solid #f5c84c",
          background: "#050505",
          color: "#f5c84c",
          fontFamily: "Arial, sans-serif",
          fontSize: 25,
          fontWeight: 900,
        }}
      >
        PC
      </div>
    ),
    size,
  );
}

