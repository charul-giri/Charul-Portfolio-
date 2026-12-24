import { ImageResponse } from "next/og";

export const size = {
  width: 64,
  height: 64,
};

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
          background: "#F6F2EB",
          border: "3px solid #161513",
          color: "#161513",
          fontSize: "26px",
          fontWeight: 700,
          letterSpacing: "-0.06em",
        }}
      >
        <span>CG</span>
        <span
          style={{
            position: "absolute",
            right: "7px",
            bottom: "7px",
            width: "7px",
            height: "7px",
            borderRadius: "9999px",
            background: "#C24124",
          }}
        />
      </div>
    ),
    { ...size }
  );
}
