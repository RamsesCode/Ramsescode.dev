import Image from "next/image";
import { AudioLines, MapPin } from "lucide-react";
import type { Project } from "@/types/portfolio";

/** Abstract concept placeholders; these are not screenshots of the real products. */
export function ProjectVisual({ project }: { project: Project }) {
  if (project.image)
    return (
      <div className="project-visual">
        <Image
          src={project.image.src}
          alt={project.image.alt}
          fill
          sizes="(max-width: 700px) 100vw, (max-width: 1100px) 50vw, 33vw"
          className="project-image"
        />
      </div>
    );

  return (
    <div
      className={`project-visual project-visual--${project.visual}`}
      aria-hidden="true"
    >
      {project.visual === "music" && (
        <>
          <div className="music-rings">
            <span />
            <span />
            <span />
          </div>
          <div className="project-concept-label">
            <MapPin size={11} /> Music near you
          </div>
          <div className="music-mark">
            <AudioLines size={34} strokeWidth={1.2} />
            <span>
              local beats<span className="concept-period">.</span>
            </span>
          </div>
          <div className="music-wave">
            {[
              12, 22, 36, 18, 42, 30, 54, 36, 22, 46, 32, 18, 28, 42, 24, 14, 32, 20, 12,
            ].map((height, index) => (
              <span key={index} style={{ height }} />
            ))}
          </div>
        </>
      )}
      {project.visual === "captions" && (
        <div className="captions-concept">
          <span className="caption-line">Live captions for every speaker.</span>
          <span className="caption-line caption-line--live">
            Captions appear as you speak.
          </span>
          <span className="caption-line caption-line--muted">
            Subtítulos en tiempo real.
          </span>
        </div>
      )}
      {project.visual === "safety" && (
        <div className="safety-concept">
          <span className="safety-ring safety-ring--outer" />
          <span className="safety-ring safety-ring--inner" />
          <span className="safety-core">Trusted contacts, one tap away.</span>
        </div>
      )}
      {project.visual === "portfolio" && (
        <div className="portfolio-concept">
          <span className="portfolio-wordmark">&gt;&gt; RamsesCode.dev</span>
          <span className="portfolio-meta">next.js · react · gsap</span>
        </div>
      )}
      <span className="visual-placeholder-label">CONCEPT PLACEHOLDER</span>
    </div>
  );
}
