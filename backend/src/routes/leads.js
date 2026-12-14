const express = require("express");
const {
  listDiscoveredLeads,
  searchLeads,
  saveLeadsToContacts,
} = require("../controllers/leadsController");

const router = express.Router();

router.get("/", listDiscoveredLeads);
router.post("/search", searchLeads);
router.post("/save", saveLeadsToContacts);

module.exports = router;
