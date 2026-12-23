import { ImageResponse } from "next/og";
import { site } from "@/data/site";

export const alt = site.title;
export const size = { width: 1200, height: 630 };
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
          background: "#09070f",
          color: "#f4f2f8",
          padding: 72,
        }}
      >
        <div style={{ fontSize: 34, color: "#bbb5c9" }}>{site.name}</div>
        <div style={{ fontSize: 96, lineHeight: 1.08, letterSpacing: -2.5, maxWidth: 960 }}>
          Messy problem in. Working system out.
        </div>
        <div style={{ width: "100%", height: 10, borderRadius: 5, background: "linear-gradient(90deg, #8f5bff, #cf8dff 45%, #ffb494)" }} />
      </div>
    ),
    size,
  );
}
