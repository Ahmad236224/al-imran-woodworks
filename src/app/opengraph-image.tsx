import { ImageResponse } from "next/og";

export const alt = "Al-Imran Wood Works — architectural doors, kitchens and bespoke woodwork";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** Social preview: typographic card in the brand palette, with a stylised pair of door leaves. */
export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", background: "#16110e", color: "#f4efe6", padding: 72, fontFamily: "serif" }}>
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", flex: 1 }}>
          <div style={{ display: "flex", fontSize: 18, letterSpacing: 6, textTransform: "uppercase", color: "#cdb595", fontFamily: "sans-serif" }}>Architectural woodwork</div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ fontSize: 92, lineHeight: 1 }}>Crafted to endure.</div>
            <div style={{ fontSize: 92, lineHeight: 1.05, fontStyle: "italic", color: "#cdb595" }}>Designed to inspire.</div>
          </div>
          <div style={{ display: "flex", fontSize: 30 }}>Al-Imran Wood Works</div>
        </div>
        <div style={{ display: "flex", width: 300, height: 486, border: "2px solid rgba(168,139,102,.6)", padding: 14, background: "#120d0a" }}>
          <div style={{ flex: 1, display: "flex", background: "linear-gradient(90deg,#5a3d2b,#3a281c)", marginRight: 4, justifyContent: "flex-end", alignItems: "center", paddingRight: 14 }}>
            <div style={{ width: 6, height: 140, background: "#cdb595" }} />
          </div>
          <div style={{ flex: 1, display: "flex", background: "linear-gradient(270deg,#5a3d2b,#3a281c)", alignItems: "center", paddingLeft: 14 }}>
            <div style={{ width: 6, height: 140, background: "#cdb595" }} />
          </div>
        </div>
      </div>
    ),
    size,
  );
}
