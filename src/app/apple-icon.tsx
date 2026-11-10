import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    <div
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        width: "100%",
        height: "100%",
        background: "#0b0d10",
        color: "#5eead4",
        fontSize: 84,
        fontWeight: 700,
      }}
    >
      {">_"}
    </div>,
    { ...size },
  );
}
