import Link from "next/link";
import type { Project } from "@/lib/portfolio";
import { ProjectVisual } from "./ProjectVisual";

export function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="project-card">
      <Link href={`/work/${project.slug}`} className="project-main-link" aria-label={`Read case study: ${project.title}`}>
        <ProjectVisual visual={project.visual} />
        <div className="project-content">
          <div className="project-kicker"><span>{project.type}</span><span>{project.organization}</span></div>
          <div className="project-title-row"><h3>{project.title}</h3><span className="project-arrow" aria-hidden="true">→</span></div>
          <p>{project.description}</p>
          <div className="project-result"><span className="result-dot"></span>{project.result}</div>
          <ul className="tags" aria-label="Technologies">{project.stack.slice(0, 4).map((tech) => <li key={tech}>{tech}</li>)}</ul>
        </div>
      </Link>
    </article>
  );
}
