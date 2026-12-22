import { ImageResponse } from "next/og";
import { projects } from "@/data/projects";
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
          background: "#08090a",
          color: "#f3f3f1",
          padding: 72,
        }}
      >
        <div style={{ fontSize: 34, color: "#b4b6ba" }}>{site.name}</div>
        <div style={{ fontSize: 78, lineHeight: 1.08, letterSpacing: -2.5, maxWidth: 960 }}>
          Software built end to end, from database to phone screen.
        </div>
        <div style={{ display: "flex", gap: 10 }}>
          {projects.map((project) => (
            <div key={project.slug} style={{ width: 123, height: 10, borderRadius: 5, background: project.accent }} />
          ))}
        </div>
      </div>
    ),
    size,
  );
}
