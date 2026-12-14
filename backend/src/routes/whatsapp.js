const express = require("express");
const { startSession, logout, getStatus } = require("../services/whatsappClient");

const router = express.Router();

router.get("/status", (req, res) => {
  res.json({ success: true, data: getStatus() });
});

router.post("/session", async (req, res, next) => {
  try {
    const data = await startSession();
    res.json({ success: true, data });
  } catch (err) {
    next(err);
  }
});

router.post("/logout", async (req, res, next) => {
  try {
    const data = await logout();
    res.json({ success: true, data });
  } catch (err) {
    next(err);
  }
});

module.exports = router;
