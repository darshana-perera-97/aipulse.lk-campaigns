const { store, createId, save } = require("../data/store");
const { isLiveRecord } = require("../data/records");
const { buildAnalytics } = require("../services/metrics");

function listContacts(req, res) {
  const { q, source } = req.query;
  let results = store.contacts.filter(isLiveRecord);

  if (source) {
    results = results.filter((c) => c.source === source);
  }

  if (q) {
    const query = String(q).toLowerCase();
    results = results.filter(
      (c) =>
        c.name.toLowerCase().includes(query) ||
        c.company.toLowerCase().includes(query) ||
        c.role.toLowerCase().includes(query)
    );
  }

  const summary = buildAnalytics().contactsSummary;
  res.json({
    success: true,
    data: results,
    total: results.length,
    meta: {
      totalContacts: summary.total,
      totalChange: summary.totalChange,
      whatsappVerified: summary.whatsappVerified,
      verifiedRate: summary.verifiedRate,
      lists: summary.lists,
      listsChange: summary.listsChange,
    },
  });
}

function getContact(req, res) {
  const contact = store.contacts.find((c) => c.id === req.params.id);
  if (!contact) {
    return res.status(404).json({ success: false, error: "Contact not found" });
  }
  res.json({ success: true, data: contact });
}

function createContact(req, res) {
  const { name, role, company, place, phone, email, source, score } = req.body;

  if (!name) {
    return res.status(400).json({ success: false, error: "name is required" });
  }

  const contact = {
    id: createId(),
    name,
    role: role || "",
    company: company || "",
    place: place || "",
    score: score ?? 50,
    whatsappVerified: Boolean(phone),
    source: source || "Manual",
    phone: phone || "",
    email: email || "",
    addedAt: new Date().toISOString(),
  };

  store.contacts.unshift(contact);
  save("contacts");
  res.status(201).json({ success: true, data: contact });
}

function updateContact(req, res) {
  const index = store.contacts.findIndex((c) => c.id === req.params.id);
  if (index === -1) {
    return res.status(404).json({ success: false, error: "Contact not found" });
  }

  const allowed = [
    "name",
    "role",
    "company",
    "place",
    "score",
    "whatsappVerified",
    "source",
    "phone",
    "email",
  ];
  const updates = {};
  for (const key of allowed) {
    if (req.body[key] !== undefined) updates[key] = req.body[key];
  }

  store.contacts[index] = { ...store.contacts[index], ...updates };
  save("contacts");
  res.json({ success: true, data: store.contacts[index] });
}

function deleteContact(req, res) {
  const index = store.contacts.findIndex((c) => c.id === req.params.id);
  if (index === -1) {
    return res.status(404).json({ success: false, error: "Contact not found" });
  }

  const [removed] = store.contacts.splice(index, 1);
  save("contacts");
  res.json({ success: true, data: removed });
}

module.exports = {
  listContacts,
  getContact,
  createContact,
  updateContact,
  deleteContact,
};
