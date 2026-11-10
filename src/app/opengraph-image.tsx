import { ImageResponse } from "next/og";

export const alt = "Ramses Sanchez, Full Stack Software Engineer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        width: "100%",
        height: "100%",
        padding: 80,
        background: "linear-gradient(135deg, #0b0d10 0%, #13181c 100%)",
        color: "#edf2f0",
      }}
    >
      <div style={{ display: "flex", color: "#5eead4", fontSize: 26 }}>
        {">> RamsesCode.dev"}
      </div>
      <div style={{ display: "flex", flexDirection: "column" }}>
        <div style={{ fontSize: 96, fontWeight: 700, lineHeight: 1 }}>Ramses Sanchez</div>
        <div style={{ marginTop: 24, fontSize: 40, color: "#a0a3a3" }}>
          Full Stack Software Engineer
        </div>
      </div>
      <div style={{ display: "flex", color: "#929696", fontSize: 24 }}>
        Polished, accessible web applications
      </div>
    </div>,
    { ...size },
  );
}
