import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

function Home() {
  const [weather, setWeather] = useState(null);
  const [weatherStatus, setWeatherStatus] = useState("idle"); // "idle" | "loading" | "success" | "error"
  const [weatherError, setWeatherError] = useState(null);

  useEffect(() => {
    const fetchWeather = async () => {
      try {
        setWeatherStatus("loading");
        setWeatherError(null);

        const res = await fetch(
          "http://localhost:3000/api/weather?city=Halifax"
        );

        if (!res.ok) {
          throw new Error(`Weather API error: ${res.status}`);
        }

        const data = await res.json();
        setWeather(data);
        setWeatherStatus("success");
      } catch (err) {
        console.error(err);
        setWeatherError(err.message || "Could not load weather");
        setWeatherStatus("error");
      }
    };

    fetchWeather();
  }, []);

  return (
    <section aria-labelledby="home-heading">
      <div className="hero-row">
        {/* Left side: intro + buttons */}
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

        {/* Right side: highlights + live weather card */}
        <div>
          <div className="card mb-3">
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

          {/* Weather widget */}
          <div className="card" aria-live="polite">
            <div className="card-body">
              <h2 className="h6 fw-semibold mb-2">Halifax Weather</h2>

              {weatherStatus === "idle" && (
                <p className="mb-0">Weather not loaded yet.</p>
              )}

              {weatherStatus === "loading" && (
                <p className="mb-0">Loading current weather...</p>
              )}

              {weatherStatus === "error" && (
                <p className="mb-0 text-danger">
                  {weatherError || "Could not load weather data."}
                </p>
              )}

              {weatherStatus === "success" && weather && (
                <div>
                  <p className="mb-1">
                    <strong>City:</strong>{" "}
                    {weather.city || "Halifax"}
                  </p>
                  <p className="mb-1">
                    <strong>Temperature:</strong>{" "}
                    {weather.temperature != null
                      ? `${weather.temperature}°C`
                      : "N/A"}
                  </p>
                  <p className="mb-0">
                    <strong>Conditions:</strong>{" "}
                    {weather.condition || weather.description || "N/A"}
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Home;
