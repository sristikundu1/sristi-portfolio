import { ImageResponse } from "next/og";

export const alt = "Sristi Kundu - Frontend Developer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: 72, color: "#f8f5fa", background: "radial-gradient(circle at 85% 20%, #ff6b66 0, transparent 30%), radial-gradient(circle at 65% 90%, #7657ff 0, transparent 38%), #100e15", fontFamily: "Arial, sans-serif" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 18, fontSize: 25 }}>
          <div style={{ width: 54, height: 54, display: "flex", alignItems: "center", justifyContent: "center", borderRadius: 16, background: "linear-gradient(135deg, #7657ff, #ef64b5)", fontWeight: 800 }}>SK</div>
          Sristi Kundu
        </div>
        <div style={{ display: "flex", flexDirection: "column", maxWidth: 920 }}>
          <div style={{ color: "#a99cff", fontSize: 22, letterSpacing: 5, textTransform: "uppercase" }}>Frontend developer</div>
          <div style={{ marginTop: 20, fontSize: 78, lineHeight: 1.02, letterSpacing: -4 }}>Building digital products that feel alive.</div>
        </div>
      </div>
    ),
    size,
  );
}
