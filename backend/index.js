const app = require("./src/app");
const env = require("./src/config/env");
const { hasSavedSession, startSession } = require("./src/services/whatsappClient");
const { startScheduler } = require("./src/services/campaignDispatch");

app.listen(env.port, () => {
  console.log(`API listening on http://localhost:${env.port}`);
  console.log(`Health check: http://localhost:${env.port}/api/health`);
  startScheduler();
  if (hasSavedSession()) {
    startSession().catch((err) => {
      console.error("WhatsApp restore failed", err);
    });
  }
});
