import { ImageResponse } from "next/og";
import { siteContent } from "@/data/content";

export const alt = `${siteContent.profile.name} — ${siteContent.profile.title}`;
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#F6F2EB",
          padding: "72px",
          color: "#161513",
          fontFamily: "sans-serif",
          borderTop: "8px solid #C24124",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderBottom: "1px solid rgba(22, 21, 19, 0.18)",
            paddingBottom: "24px",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
            <div
              style={{
                width: "46px",
                height: "46px",
                border: "1.5px solid #161513",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "20px",
                fontWeight: 700,
                color: "#161513",
              }}
            >
              {siteContent.profile.logo}
            </div>
            <span
              style={{
                fontSize: "20px",
                letterSpacing: "0.14em",
                color: "#161513",
              }}
            >
              {siteContent.profile.displayName}
            </span>
          </div>
          <span
            style={{
              fontSize: "18px",
              color: "#C24124",
              letterSpacing: "0.08em",
            }}
          >
            {siteContent.profile.location.toUpperCase()}
          </span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
          <div
            style={{
              fontSize: "66px",
              fontWeight: 600,
              lineHeight: 1.04,
              letterSpacing: "-0.035em",
              maxWidth: "980px",
            }}
          >
            {siteContent.profile.heroHeadline}
          </div>
          <div
            style={{
              fontSize: "24px",
              color: "#4B4740",
            }}
          >
            {siteContent.profile.title}
          </div>
        </div>
      </div>
    ),
    { ...size }
  );
}
