const { store, createId, save } = require("../data/store");

function searchLeads(req, res) {
  const {
    jobTitle,
    location,
    industry,
    companySize,
    keywords,
    minScore,
  } = req.body || {};

  let results = [...store.leads];

  if (jobTitle) {
    const q = String(jobTitle).toLowerCase();
    results = results.filter((l) => l.role.toLowerCase().includes(q));
  }

  if (location) {
    const q = String(location).toLowerCase();
    results = results.filter((l) => l.place.toLowerCase().includes(q));
  }

  if (industry) {
    results = results.filter((l) => l.industry === industry);
  }

  if (companySize) {
    results = results.filter((l) => l.companySize === companySize);
  }

  if (keywords) {
    const list = Array.isArray(keywords)
      ? keywords.map((k) => String(k).toLowerCase())
      : String(keywords)
          .split(",")
          .map((k) => k.trim().toLowerCase())
          .filter(Boolean);

    if (list.length) {
      results = results.filter((l) =>
        list.some((k) => l.keywords.map((x) => x.toLowerCase()).includes(k))
      );
    }
  }

  if (minScore !== undefined) {
    const score = Number(minScore);
    results = results.filter((l) => l.score >= score);
  }

  results.sort((a, b) => b.score - a.score);

  res.json({
    success: true,
    data: results,
    total: results.length,
    matchedEstimate: Math.max(results.length * 240, results.length),
  });
}

function saveLeadsToContacts(req, res) {
  const { leadIds } = req.body || {};

  if (!Array.isArray(leadIds) || leadIds.length === 0) {
    return res.status(400).json({
      success: false,
      error: "leadIds must be a non-empty array",
    });
  }

  const saved = [];
  for (const leadId of leadIds) {
    const lead = store.leads.find((l) => l.id === leadId);
    if (!lead) continue;

    const already = store.contacts.find(
      (c) => c.name === lead.name && c.company === lead.company
    );
    if (already) {
      saved.push(already);
      continue;
    }

    const contact = {
      id: createId(),
      name: lead.name,
      role: lead.role,
      company: lead.company,
      place: lead.place,
      score: lead.score,
      whatsappVerified: true,
      source: "Lead finder",
      phone: "",
      email: "",
      addedAt: new Date().toISOString(),
    };
    store.contacts.unshift(contact);
    saved.push(contact);
  }

  if (saved.length) {
    save("contacts");
  }

  res.status(201).json({ success: true, data: saved, total: saved.length });
}

module.exports = { searchLeads, saveLeadsToContacts };
