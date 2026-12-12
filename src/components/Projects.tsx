
import ProjectCard from "./ProjectCard";
import { projects } from "@/data/projects";

export default function Projects() {
  return (
    <section className="projects-section" id="projects">
      <div className="projects-heading">
        <div>
          <p className="eyebrow">02 — SELECTED WORK</p>
          <h2>Projects that solve real problems.</h2>
          <p className="projects-subtitle">
            A collection of applications and solutions
            I've worked on or explored.
          </p>
        </div>

        <span className="project-count">
          0{projects.length} PROJECTS
        </span>
      </div>

      <div className="projects-grid">
        {projects.map((project) => (
          <ProjectCard
            key={project.title}
            title={project.title}
            description={project.description}
            category={project.category}
            technologies={project.technologies}
            githubUrl={project.githubUrl}
            liveUrl={project.liveUrl}
          />
        ))}
      </div>
    </section>
  );
}
