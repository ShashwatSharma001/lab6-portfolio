import React from 'react';

const projects = [
  {
    title: 'Research Paper Web App',
    tech: 'React, Firebase',
    desc: 'A web application that allows users to search, upload, and read research papers. Includes search, pagination, and basic authentication.',
  },
  {
    title: 'Data Structures Assignments',
    tech: 'Java',
    desc: 'Implemented linked lists, stacks, queues, and algorithms as part of coursework, with a focus on performance and clean code.',
  },
  {
    title: 'Risk Analysis & Visualization Project',
    tech: 'Spreadsheets, Data Visualization',
    desc: 'Created a risk map and supporting materials to explain different types of risk in a management course project.',
  },
];

function Projects() {
  return (
    <section aria-labelledby="projects-heading">
      <h1 id="projects-heading" className="mb-4">
        Projects
      </h1>
      <p className="mb-4">
        Here are a few academic and personal projects that reflect my interests in
        web development, data, and clear communication of technical ideas.
      </p>

      <div className="row gy-4">
        {projects.map((project) => (
          <div key={project.title} className="col-md-6">
            <article className="card shadow-sm h-100">
              <div className="card-body">
                <h2 className="h5">{project.title}</h2>
                <p className="small text-muted">Technologies: {project.tech}</p>
                <p className="mb-0">{project.desc}</p>
              </div>
            </article>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Projects;
