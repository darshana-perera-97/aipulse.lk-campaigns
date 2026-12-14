const { store, createId, save } = require("../data/store");
const { searchPlaces } = require("../services/serper");

function listDiscoveredLeads(req, res) {
  const results = store.discoveredLeads || [];
  res.json({
    success: true,
    data: results,
    total: results.length,
    matchedEstimate: results.length,
  });
}

function mapPlace(place) {
  const rating = Number(place.rating) || 0;
  const name = place.title || "Unknown business";
  return {
    id: createId(),
    name,
    role: place.category || "",
    company: name,
    place: place.address || "",
    phone: place.phoneNumber || "",
    website: place.website || "",
    rating,
    score: Math.round((Math.min(rating, 5) / 5) * 100),
    source: "serper",
    searchedAt: new Date().toISOString(),
  };
}

async function searchLeads(req, res, next) {
  try {
    const places = await searchPlaces(req.body || {});
    const results = places.map(mapPlace);
    store.discoveredLeads = results;
    save("discoveredLeads");
    res.json({
      success: true,
      data: results,
      total: results.length,
      matchedEstimate: results.length,
    });
  } catch (err) {
    next(err);
  }
}

function findLead(leadId) {
  return (
    (store.discoveredLeads || []).find((lead) => lead.id === leadId) ||
    store.leads.find((lead) => lead.id === leadId)
  );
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
    const lead = findLead(leadId);
    if (!lead) continue;

    const phone = String(lead.phone || "").trim();
    const already = store.contacts.find((contact) => {
      if (phone && String(contact.phone || "").trim() === phone) return true;
      return contact.name === lead.name && contact.company === lead.company;
    });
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
      whatsappVerified: Boolean(phone),
      source: "Lead finder",
      phone,
      website: lead.website || "",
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

module.exports = { listDiscoveredLeads, searchLeads, saveLeadsToContacts };
