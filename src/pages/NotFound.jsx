import React from 'react';
import { Link } from 'react-router-dom';

function NotFound() {
  return (
    <section className="text-center py-5" aria-labelledby="not-found-heading">
      <h1 id="not-found-heading" className="display-5 fw-bold mb-3">
        404 – Page Not Found
      </h1>
      <p className="mb-4">
        The page you&apos;re looking for doesn&apos;t exist or may have been moved.
      </p>
      <Link to="/" className="btn btn-primary">
        Go back Home
      </Link>
    </section>
  );
}

export default NotFound;
