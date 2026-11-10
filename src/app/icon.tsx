import { ImageResponse } from "next/og";

export const size = { width: 32, height: 32 };
export const contentType = "image/png";

export default function Icon() {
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
        fontSize: 16,
        fontWeight: 700,
        borderRadius: 6,
      }}
    >
      {">_"}
    </div>,
    { ...size },
  );
}
