// src/pages/About.jsx
import React from "react";
import Skills from "../components/Skills.jsx";

function About() {
  return (
    <section aria-labelledby="about-heading">
      <h1 id="about-heading" className="mb-4">
        About Me
      </h1>

      {/* ...your existing education, experience, career goals text... */}

      {/* New interactive skills section */}
      <Skills />
    </section>
  );
}

export default About;
