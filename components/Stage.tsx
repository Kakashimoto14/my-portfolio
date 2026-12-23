import Image from "next/image";
import type { Project, Screen } from "@/data/projects";

function sizesFor(screen: Screen): string {
  return screen.device === "phone" ? "(min-width: 64rem) 24rem, 50vw" : "(min-width: 64rem) 60rem, 100vw";
}

export function Device({
  screen,
  eager = false,
  className = "",
}: {
  screen: Screen;
  eager?: boolean;
  className?: string;
}) {
  return (
    <div
      className={`device device-${screen.device} ${className}`}
      // Desktop captures vary slightly in shape, so the frame follows the image.
      style={screen.device === "desktop" ? { aspectRatio: `${screen.width} / ${screen.height}` } : undefined}
    >
      <Image
        src={screen.src}
        alt={screen.alt}
        width={screen.width}
        height={screen.height}
        sizes={sizesFor(screen)}
        loading={eager ? "eager" : "lazy"}
      />
    </div>
  );
}

/** The project name as giant type behind its screens. The font size follows the length of the name. */
export function Ghost({ name }: { name: string }) {
  return (
    <span aria-hidden="true" className="ghost" style={{ "--length": Math.max(name.length, 5) } as React.CSSProperties}>
      {name}
    </span>
  );
}

/** The composed preview of a project: phones together, or a desktop with its phone version. */
export function Stage({
  project,
  eager = false,
  className = "",
}: {
  project: Project;
  eager?: boolean;
  className?: string;
}) {
  const screens = project.cover.flatMap((index) => project.screens[index] ?? []);
  const phones = screens.filter((screen) => screen.device === "phone").length;
  const scene = phones === screens.length ? "scene-phones" : phones > 0 ? "scene-mixed" : "scene-single";

  return (
    <div className={`stage stage-cover ${className}`}>
      <Ghost key={`${project.slug}-ghost`} name={project.name} />
      <div key={project.slug} className={`stage-scene enter ${scene}`} data-count={screens.length}>
        {screens.map((screen) => (
          <Device key={screen.src} screen={screen} eager={eager} />
        ))}
      </div>
    </div>
  );
}
