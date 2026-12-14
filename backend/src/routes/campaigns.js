const express = require("express");
const {
  listCampaigns,
  getCampaign,
  createCampaign,
  updateCampaign,
  deleteCampaign,
  uploadCampaignMedia,
} = require("../controllers/campaignsController");
const { upload } = require("../services/uploads");

const router = express.Router();

router.get("/", listCampaigns);
router.post("/media", (req, res, next) => {
  upload.single("file")(req, res, (err) => {
    if (err) {
      err.status = err.status || 400;
      next(err);
      return;
    }
    uploadCampaignMedia(req, res, next);
  });
});
router.get("/:id", getCampaign);
router.post("/", createCampaign);
router.patch("/:id", updateCampaign);
router.delete("/:id", deleteCampaign);

module.exports = router;
