const express = require("express");
const campaignsRouter = require("./campaigns");
const contactsRouter = require("./contacts");
const leadsRouter = require("./leads");
const templatesRouter = require("./templates");
const analyticsRouter = require("./analytics");
const settingsRouter = require("./settings");

const router = express.Router();

router.get("/health", (req, res) => {
  res.json({
    success: true,
    data: {
      status: "ok",
      service: "aipulse-lk-campaigns-api",
      timestamp: new Date().toISOString(),
    },
  });
});

router.use("/campaigns", campaignsRouter);
router.use("/contacts", contactsRouter);
router.use("/leads", leadsRouter);
router.use("/templates", templatesRouter);
router.use("/analytics", analyticsRouter);
router.use("/settings", settingsRouter);

module.exports = router;
