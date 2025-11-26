// server.js

console.log("server.js now running...");

require("dotenv").config();
const express = require("express");
const cors = require("cors");
const fetch = require("node-fetch");
const fs = require("fs");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

// ─────────── Projects API ───────────
app.get("/api/projects", (req, res) => {
  try {
    const file = path.join(__dirname, "projects.json");
    const raw = fs.readFileSync(file, "utf8"); // read as text
    const projects = JSON.parse(raw);         // parse string → JSON
    res.json(projects);
  } catch (e) {
    console.log("PROJECT API ERROR:", e);
    res.status(500).json({ error: "Cannot load projects" });
  }
});



// ─────────── Weather API ───────────
app.get("/api/weather", async (req, res) => {
  const city = req.query.city || "Halifax";
  const apiKey = process.env.OPENWEATHER_API_KEY;

  // Helper: fallback data
  const fallback = (note) => ({
    city,
    temperature: 4,
    humidity: 81,
    note
  });

  // If no API key → return dummy data but still 200 OK
  if (!apiKey) {
    console.log("No OPENWEATHER_API_KEY set, using fallback weather.");
    return res.json(fallback("NO API KEY — dummy data returned"));
  }

  try {
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;
    const r = await fetch(url);

    if (!r.ok) {
      console.log("OpenWeather non-OK status:", r.status);
      // If OpenWeather is angry, also fallback instead of error
      return res.json(fallback(`OpenWeather status ${r.status} — fallback used`));
    }

    const d = await r.json();

    return res.json({
      city: d.name,
      temperature: d.main.temp,
      humidity: d.main.humidity
    });
  } catch (e) {
    console.log("Weather fetch failed:", e.message);
    // On any error, send fallback data
    return res.json(fallback("Weather fetch failed — fallback used"));
  }
});


// ─────────── 404 Not Found ───────────
app.use("/api", (_, res) => res.status(404).json({ error: "Route not found" }));

// ─────────── START SERVER ───────────
app.listen(PORT, () => console.log(`SERVER LIVE → http://localhost:${PORT}`));
