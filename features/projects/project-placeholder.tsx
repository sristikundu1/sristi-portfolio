import Image from "next/image";
import { MousePointer2 } from "lucide-react";
import type { Project } from "@/types/project";

const projectScreenshots = {
  homebite: {
    src: "/images/projects/full-page/homebite.webp",
    width: 1920,
    height: 11775,
  },
  leaforia: {
    src: "/images/projects/full-page/leaforia.webp",
    width: 1920,
    height: 9210,
  },
  knoa: {
    src: "/images/projects/full-page/knoa.webp",
    width: 1920,
    height: 7545,
  },
} as const;

export function ProjectPlaceholder({ project }: { project: Project }) {
  const screenshot = projectScreenshots[project.slug as keyof typeof projectScreenshots];

  return (
    <div className={`project-browser project-browser-${project.accent}`}>
      <div className="project-browser-chrome" aria-hidden="true">
        <span /><span /><span />
        <div><i />{project.slug}.app</div>
      </div>
      <div className="project-screenshot-viewport">
        <Image
          className="project-screenshot-image"
          src={screenshot.src}
          alt={`${project.title} website interface`}
          width={screenshot.width}
          height={screenshot.height}
          sizes="(max-width: 768px) 82vw, (max-width: 1088px) 88vw, 620px"
          quality={90}
        />
        <span className="project-screenshot-hint" aria-hidden="true">
          <MousePointer2 /> Hover to explore
        </span>
      </div>
      <span className="project-placeholder-label">Full-page preview</span>
    </div>
  );
}
