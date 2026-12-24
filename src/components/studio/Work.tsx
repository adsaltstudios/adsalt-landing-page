import { useRef } from "react";
import { site } from "@/content/site";
import type { Project } from "@/content/types";
import { work } from "@/content/work";
import { useRise } from "@/hooks/use-rise";
import { TextLink } from "./ui";

const ProjectItem = ({ project }: { project: Project }) => (
  <li className="project" data-rise>
    <div className="project-frame">
      {project.image ? (
        <img src={project.image} alt={project.alt ?? ""} loading="lazy" decoding="async" />
      ) : (
        <p className="project-empty">A real project goes here</p>
      )}
    </div>
    <div className="project-words">
      <h3>{project.href ? <TextLink href={project.href}>{project.name}</TextLink> : project.name}</h3>
      <p className="project-kind">{project.kind}</p>
      <p className="project-note">{project.note}</p>
    </div>
  </li>
);

/** Real projects: the first one large, the rest side by side. */
export const Work = () => {
  const root = useRef<HTMLElement>(null);
  useRise(root);

  return (
    <section ref={root} id="work" className="work section">
      <h2 className="section-title" data-rise>
        {site.work.title}
      </h2>
      <ul className="project-grid">
        {work.projects.map((project) => (
          <ProjectItem key={project.name} project={project} />
        ))}
      </ul>
    </section>
  );
};
