// src/components/Footer.jsx
import React from "react";

function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-dark text-light py-3 mt-auto">
      <div className="container d-flex justify-content-between align-items-center">
        <p className="mb-0 small">&copy; {year} Shashwat Sharma</p>
        <p className="mb-0 small">Built with React &amp; Bootstrap</p>
      </div>
    </footer>
  );
}

export default Footer;
