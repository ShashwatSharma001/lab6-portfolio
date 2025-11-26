// src/pages/Projects.jsx
import React, { useEffect, useState } from "react";

function Projects() {
  const [projects, setProjects] = useState([]);
  const [status, setStatus] = useState("idle"); // 'idle' | 'loading' | 'success' | 'error'
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchProjects = async () => {
      try {
        setStatus("loading");
        setError(null);

        const res = await fetch("http://localhost:3000/api/projects");
        if (!res.ok) {
          throw new Error(`Server responded with ${res.status}`);
        }

        const data = await res.json();
        setProjects(data);
        setStatus("success");
      } catch (err) {
        console.error(err);
        setError(err.message || "Something went wrong fetching projects");
        setStatus("error");
      }
    };

    fetchProjects();
  }, []);

  return (
    <section aria-labelledby="projects-heading">
      <h1 id="projects-heading" className="mb-4">
        Projects
      </h1>

      {status === "loading" && <p>Loading projects...</p>}

      {status === "error" && (
        <div className="alert alert-danger" role="alert">
          Could not load projects: {error}
        </div>
      )}

      {status === "success" && projects.length === 0 && (
        <p className="text-muted">No projects found yet.</p>
      )}

      {status === "success" && projects.length > 0 && (
        <div className="row row-cols-1 row-cols-md-2 g-4">
          {projects.map((project) => (
            <div key={project.id} className="col">
              <article className="card h-100" aria-label={project.name}>
                <div className="card-body d-flex flex-column">
                  <h2 className="h5 card-title">{project.name}</h2>
                  <p className="small text-muted mb-1">
                    Author: {project.author}
                  </p>
                  <p className="small text-muted mb-2">
                    Languages: {project.languages.join(", ")}
                  </p>
                  <p className="card-text flex-grow-1">{project.description}</p>
                </div>
              </article>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}

export default Projects;
