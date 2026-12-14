const express = require("express");
const {
  listCampaigns,
  getCampaign,
  createCampaign,
  updateCampaign,
  deleteCampaign,
} = require("../controllers/campaignsController");

const router = express.Router();

router.get("/", listCampaigns);
router.get("/:id", getCampaign);
router.post("/", createCampaign);
router.patch("/:id", updateCampaign);
router.delete("/:id", deleteCampaign);

module.exports = router;
