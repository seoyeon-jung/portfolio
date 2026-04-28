import { ImageResponse } from "next/og";

export const size = {
  width: 32,
  height: 32,
};

export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    <div
      style={{
        width: "32px",
        height: "32px",
        borderRadius: "9px",
        background: "#2563EB",
        color: "#FFFFFF",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        fontSize: "14px",
        fontWeight: 800,
        letterSpacing: "-1px",
      }}
    >
      SY
    </div>,
    {
      ...size,
    },
  );
}
