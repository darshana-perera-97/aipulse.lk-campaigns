const express = require("express");
const {
  getSettings,
  updateProfile,
  getWhatsApp,
  updateWhatsApp,
} = require("../controllers/settingsController");

const router = express.Router();

router.get("/", getSettings);
router.patch("/profile", updateProfile);
router.get("/whatsapp", getWhatsApp);
router.patch("/whatsapp", updateWhatsApp);

module.exports = router;
