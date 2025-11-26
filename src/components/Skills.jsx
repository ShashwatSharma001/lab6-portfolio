// src/components/Skills.jsx
import React, { useState, useMemo } from "react";

const ALL_SKILLS = [
  { name: "React", category: "Frontend" },
  { name: "JavaScript (ES6+)", category: "Frontend" },
  { name: "HTML5", category: "Frontend" },
  { name: "CSS3 / Bootstrap", category: "Frontend" },
  { name: "Java", category: "Backend" },
  { name: "Node.js", category: "Backend" },
  { name: "Firebase", category: "Backend" },
  { name: "Git / GitLab / GitHub", category: "Tools" },
  { name: "Testing (Vitest, RTL)", category: "Tools" },
];

const CATEGORIES = ["All", "Frontend", "Backend", "Tools"];

function Skills() {
  const [searchTerm, setSearchTerm] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredSkills = useMemo(() => {
    const lower = searchTerm.toLowerCase();

    return ALL_SKILLS.filter((skill) => {
      const matchesText =
        skill.name.toLowerCase().includes(lower) ||
        skill.category.toLowerCase().includes(lower);

      const matchesCategory =
        activeCategory === "All" || skill.category === activeCategory;

      return matchesText && matchesCategory;
    });
  }, [searchTerm, activeCategory]);

  return (
    <section aria-labelledby="skills-heading" className="mt-4">
      <h2 id="skills-heading" className="h4 mb-3">
        Skills
      </h2>

      <div className="mb-3">
        <label htmlFor="skill-search" className="form-label">
          Search skills
        </label>
        <input
          id="skill-search"
          type="text"
          className="form-control"
          placeholder="Type e.g. 'Frontend' or 'React'..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)} // on-the-fly filtering
        />
      </div>

      <div className="mb-3 d-flex flex-wrap gap-2">
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            type="button"
            className={`btn btn-sm ${
              activeCategory === cat ? "btn-primary" : "btn-outline-primary"
            }`}
            onClick={() => setActiveCategory(cat)}
          >
            {cat}
          </button>
        ))}
      </div>

      {filteredSkills.length === 0 ? (
        <p className="text-muted">No skills match that search yet.</p>
      ) : (
        <ul className="list-group">
          {filteredSkills.map((skill) => (
            <li
              key={skill.name}
              className="list-group-item d-flex justify-content-between align-items-center"
            >
              <span>{skill.name}</span>
              <span className="badge bg-secondary">{skill.category}</span>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

export default Skills;
