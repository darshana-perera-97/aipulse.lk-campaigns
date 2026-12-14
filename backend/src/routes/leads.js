const express = require("express");
const {
  searchLeads,
  saveLeadsToContacts,
} = require("../controllers/leadsController");

const router = express.Router();

router.post("/search", searchLeads);
router.post("/save", saveLeadsToContacts);

module.exports = router;
