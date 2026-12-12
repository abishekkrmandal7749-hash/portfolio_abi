
interface ProjectProps {
  title: string;
  description: string;
  category: string;
  technologies: string[];
  githubUrl?: string;
  liveUrl?: string;
}

export default function ProjectCard({
  title,
  description,
  category,
  technologies,
  githubUrl,
  liveUrl,
}: ProjectProps) {
  return (
    <article className="project-card">
      <div className="project-card-top">
        <span className="project-category">{category}</span>
        <span className="project-icon">↗</span>
      </div>

      <h3>{title}</h3>

      <p className="project-description">
        {description}
      </p>

      <div className="project-technologies">
        {technologies.map((technology) => (
          <span key={technology}>{technology}</span>
        ))}
      </div>

      <div className="project-links">
        {githubUrl && (
          <a href={githubUrl} target="_blank" rel="noopener noreferrer">
            GitHub ↗
          </a>
        )}

        {liveUrl && (
          <a href={liveUrl} target="_blank" rel="noopener noreferrer">
            Live Demo ↗
          </a>
        )}
      </div>
    </article>
  );
}
