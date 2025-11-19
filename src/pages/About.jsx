// src/pages/About.jsx
import React from "react";

function About() {
  return (
    <section aria-labelledby="about-heading">
      <h1 id="about-heading" className="mb-4">
        About Me
      </h1>

      <h2 className="h4">Education</h2>
      <p>
        I am pursuing a <strong>Bachelor of Computer Science</strong> with a{" "}
        <strong>Minor in Management</strong> at Dalhousie University. My coursework
        includes web systems, data structures and algorithms, databases, and
        management courses.
      </p>

      <h2 className="h4 mt-4">Experience</h2>
      <p>
        I have worked in roles at Nova Scotia Health Authority and in the service
        industry. These experiences helped me build strong communication, teamwork,
        and problem-solving skills while balancing work and studies.
      </p>

      <h2 className="h4 mt-4">Technical Skills</h2>
      <ul>
        <li>React, JavaScript (ES6+), HTML5, CSS3, Bootstrap</li>
        <li>Java, basic Node.js, Firebase</li>
        <li>Git, GitLab, GitHub</li>
      </ul>

      <h2 className="h4 mt-4">Career Goals</h2>
      <p>
        I am interested in roles that combine technology and real-world impact,
        including web development, data-focused systems, and security. I enjoy
        learning new tools and improving my problem-solving skills through
        projects.
      </p>
    </section>
  );
}

export default About;
