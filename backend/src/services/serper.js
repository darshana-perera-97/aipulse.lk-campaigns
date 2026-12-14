const env = require("../config/env");

function buildQuery({ jobTitle, location, industry, keywords }) {
  const keywordList = Array.isArray(keywords)
    ? keywords
    : String(keywords || "")
        .split(",")
        .map((keyword) => keyword.trim())
        .filter(Boolean);

  return [jobTitle, industry, ...keywordList, location]
    .map((part) => String(part || "").trim())
    .filter(Boolean)
    .join(" ");
}

async function searchPlaces(filters) {
  if (!env.serperApiKey) {
    const error = new Error("SERPER_API_KEY is not configured");
    error.status = 400;
    throw error;
  }

  const q = buildQuery(filters);
  if (!q) {
    const error = new Error("Enter a job title, industry, keyword, or location");
    error.status = 400;
    throw error;
  }

  const response = await fetch("https://google.serper.dev/places", {
    method: "POST",
    headers: {
      "X-API-KEY": env.serperApiKey,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ q, hl: "en", gl: "lk" }),
  });

  const payload = await response.json().catch(() => ({}));
  if (!response.ok) {
    const error = new Error(payload.message || payload.error || "Serper search failed");
    error.status = response.status >= 500 ? 502 : 400;
    throw error;
  }

  return Array.isArray(payload.places) ? payload.places : [];
}

module.exports = { searchPlaces, buildQuery };
