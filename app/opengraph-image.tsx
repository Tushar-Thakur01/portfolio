import { ImageResponse } from "next/og";

export const alt = "Tushar Thakur: SDE & AI/ML Engineer building AI-powered systems";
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
          justifyContent: "center",
          padding: 80,
          background: "#000000",
          color: "#f1ecff",
          fontFamily: "monospace",
        }}
      >
        <div style={{ fontSize: 32, color: "#a79fc4", display: "flex" }}>
          <span style={{ color: "#b44dff", marginRight: 16 }}>$</span> whoami
        </div>
        <div style={{ fontSize: 88, fontWeight: 700, marginTop: 24, display: "flex" }}>Tushar Thakur</div>
        <div style={{ fontSize: 40, color: "#b44dff", marginTop: 20, display: "flex" }}>
          SDE &amp; AI/ML Engineer building AI-powered systems
        </div>
        <div style={{ fontSize: 28, color: "#a79fc4", marginTop: 48, display: "flex" }}>
          Python · TypeScript · RAG · GraphQL · MCP
        </div>
      </div>
    ),
    size,
  );
}
