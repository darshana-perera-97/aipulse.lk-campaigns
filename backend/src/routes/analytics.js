const express = require("express");
const {
  getAnalytics,
  getDashboard,
} = require("../controllers/analyticsController");

const router = express.Router();

router.get("/", getAnalytics);
router.get("/dashboard", getDashboard);

module.exports = router;
