import React from "react";
import { ExternalLink } from "lucide-react";

export default function Projects({ projects }) {
  const safeProjects = Array.isArray(projects) ? projects : [];
  return (
    <section>
      <div className="container">
        <h2>Projects</h2>
        <div className="projects-grid">
          {safeProjects.length ? safeProjects.map((project, i) => (
            <div key={project.id ?? i} className="card">
              <h3>{project.title ?? "Project Title"}</h3>
              <p>{project.description ?? "No Description"}</p>
              <div className="project-tech">
                {(project.technologies ?? []).map((tech, index) => (
                  <span key={index}>{tech}</span>
                ))}
              </div>
              <a href={project.link ?? "#"} target="_blank" rel="noopener noreferrer">
                View Project <ExternalLink size={16} />
              </a>
            </div>
          )) : <p>No projects available.</p>}
        </div>
      </div>
    </section>
  );
}
