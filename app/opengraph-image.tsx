import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "Thiago Muniz — Java Software Engineer · QA Automation Engineer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OgImage() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "center", padding: "80px", background: "#07090d", color: "#e8ecf3", fontFamily: "Georgia, serif" }}>
        <div style={{ display: "flex", fontSize: 26, letterSpacing: 4, color: "#e3a857", fontFamily: "monospace", marginBottom: 36 }}>
          ORLANDO, FL · QA AUTOMATION · JAVA ENGINEERING
        </div>
        <div style={{ display: "flex", fontSize: 84, lineHeight: 1.05, marginBottom: 28 }}>
          I build enterprise software. Then I prove it works.
        </div>
        <div style={{ display: "flex", fontSize: 34, color: "#a7b2c4", fontFamily: "sans-serif" }}>
          Thiago Muniz — Java Software Engineer · QA Automation Engineer
        </div>
      </div>
    ),
    size
  );
}
