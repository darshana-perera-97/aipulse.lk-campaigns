require("dotenv").config();

const env = {
  port: Number(process.env.PORT) || 4000,
  nodeEnv: process.env.NODE_ENV || "development",
  corsOrigin: process.env.CORS_ORIGIN || "http://localhost:3000",
  serperApiKey: process.env.SERPER_API_KEY || "",
  chromePath: process.env.CHROME_PATH || "",
};

module.exports = env;
