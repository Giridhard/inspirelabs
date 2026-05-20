import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "Inspire Labs — AI-native parent company";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OG() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 64,
          background:
            "radial-gradient(60% 60% at 18% 22%, #FF8B4C 0%, transparent 65%), radial-gradient(60% 60% at 82% 28%, #E85D2F 0%, transparent 60%), #F8F2EA",
          color: "#1F1B16",
          fontFamily: "Inter, system-ui, sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 14, fontSize: 22, fontWeight: 600 }}>
          <span style={{ width: 14, height: 14, background: "#E85D2F", borderRadius: 3 }} />
          inspire<span style={{ color: "#E85D2F" }}>.</span>labs
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          <span style={{ fontSize: 24, letterSpacing: 6, textTransform: "uppercase", color: "#3F3A33" }}>
            AI-NATIVE PARENT COMPANY
          </span>
          <span style={{ fontSize: 90, fontWeight: 600, lineHeight: 1, letterSpacing: -3 }}>
            <span style={{ color: "#E85D2F" }}>AI</span> driven 360° performance marketing system{" "}
            <span style={{ color: "#E85D2F" }}>for Brands</span>
          </span>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 18, color: "#3F3A33" }}>
          <span>200M monthly users · 7 operating brands · bootstrapped since 2013</span>
          <span>inspirelabs.in</span>
        </div>
      </div>
    ),
    { ...size },
  );
}
