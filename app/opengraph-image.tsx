import { ImageResponse } from "next/og"
import { profile } from "@/content"

export const alt = `${profile.name} — ${profile.roleLine}`
export const size = { width: 1200, height: 630 }
export const contentType = "image/png"

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          background: "#F7F4EE",
          color: "#1B1916",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ width: 16, background: "#8E3B24" }} />
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            padding: "72px 72px 64px 64px",
            flex: 1,
          }}
        >
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div
              style={{
                fontSize: 22,
                letterSpacing: "0.14em",
                textTransform: "uppercase",
                color: "#8E3B24",
              }}
            >
              {profile.eyebrow}
            </div>
            <div
              style={{
                marginTop: 18,
                fontSize: 92,
                fontWeight: 600,
                letterSpacing: "-0.045em",
                lineHeight: 0.92,
              }}
            >
              {profile.name}
            </div>
            <div style={{ marginTop: 22, fontSize: 34, lineHeight: 1.15, maxWidth: 760 }}>
              {profile.hook}
            </div>
          </div>
            <div style={{ display: "flex", gap: 36, fontSize: 22 }}>
              <span>0.94 label accuracy</span>
              <span>R2 0.98 algal bloom</span>
              <span>CGPA 9.57</span>
            </div>
        </div>
      </div>
    ),
    { ...size },
  )
}
