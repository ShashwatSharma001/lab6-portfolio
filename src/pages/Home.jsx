import React from "react";
import { Link } from "react-router-dom";

function Home() {
  return (
    <section aria-labelledby="home-heading">
      <div className="hero-row">
        <div>
          <span className="hero-highlight mb-3 d-inline-flex">
            <span>👋</span> <span>Computer Science @ Dal</span>
          </span>

          <h1 id="home-heading" className="page-title">
            Hi, I&apos;m Shashwat Sharma
          </h1>

          <p className="lead-text mb-3">
            I&apos;m a Computer Science student at Dalhousie University with a
            passion for web development, data, and building systems that have
            real-world impact.
          </p>

          <p className="mb-4">
            This portfolio highlights some of my academic and personal projects,
            my technical skills, and what I&apos;m working toward next.
          </p>

          <div className="d-flex gap-2 flex-wrap">
            <Link to="/projects" className="btn btn-primary">
              View Projects
            </Link>
            <Link to="/about" className="btn btn-outline-secondary">
              Learn more about me
            </Link>
          </div>
        </div>

        <div>
          <div className="card">
            <div className="card-body">
              <h2 className="h5 fw-semibold mb-3">Quick Highlights</h2>
              <ul className="mb-0">
                <li>BCS + Management Minor at Dalhousie University</li>
                <li>Experience with React, JavaScript, Java, Firebase</li>
                <li>Comfortable with Git, GitLab, GitHub, and deployments</li>
                <li>Interested in web, data, and security-focused systems</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Home;
