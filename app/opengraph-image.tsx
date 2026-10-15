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
                letterSpacing: "0.16em",
                textTransform: "uppercase",
                color: "#8E3B24",
              }}
            >
              {profile.role}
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
            <div style={{ marginTop: 16, fontSize: 32, color: "#5F584E" }}>
              {profile.organization}
            </div>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 28 }}>
            <div style={{ fontSize: 34, lineHeight: 1.3, maxWidth: 860 }}>
              {profile.hook}
            </div>
            <div style={{ display: "flex", gap: 48, fontSize: 22 }}>
              <span>M.Tech CGPA 9.57</span>
              <span>R2 0.98 algal bloom</span>
              <span>94% issue triage</span>
            </div>
          </div>
        </div>
      </div>
    ),
    { ...size },
  )
}
