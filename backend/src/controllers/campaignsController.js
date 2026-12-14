const { store, createId, save } = require("../data/store");

function listCampaigns(req, res) {
  const { status, q } = req.query;
  let results = [...store.campaigns];

  if (status && status !== "All") {
    results = results.filter((c) => c.status === status);
  }

  if (q) {
    const query = String(q).toLowerCase();
    results = results.filter(
      (c) =>
        c.name.toLowerCase().includes(query) ||
        c.segment.toLowerCase().includes(query)
    );
  }

  res.json({ success: true, data: results, total: results.length });
}

function getCampaign(req, res) {
  const campaign = store.campaigns.find((c) => c.id === req.params.id);
  if (!campaign) {
    return res.status(404).json({ success: false, error: "Campaign not found" });
  }
  res.json({ success: true, data: campaign });
}

function createCampaign(req, res) {
  const { name, segment, channel, status, runAt, message, templateId } = req.body;

  if (!name || !segment) {
    return res.status(400).json({
      success: false,
      error: "name and segment are required",
    });
  }

  const now = new Date().toISOString();
  const campaign = {
    id: createId(),
    name,
    segment,
    sent: 0,
    delivered: 0,
    read: 0,
    replied: 0,
    status: status || (runAt ? "Scheduled" : "Active"),
    channel: channel || "WhatsApp",
    runAt: runAt || null,
    message: message || null,
    templateId: templateId || null,
    createdAt: now,
    updatedAt: now,
  };

  store.campaigns.unshift(campaign);
  save("campaigns");
  res.status(201).json({ success: true, data: campaign });
}

function updateCampaign(req, res) {
  const index = store.campaigns.findIndex((c) => c.id === req.params.id);
  if (index === -1) {
    return res.status(404).json({ success: false, error: "Campaign not found" });
  }

  const allowed = ["name", "segment", "status", "channel", "runAt", "message", "templateId"];
  const updates = {};
  for (const key of allowed) {
    if (req.body[key] !== undefined) updates[key] = req.body[key];
  }

  store.campaigns[index] = {
    ...store.campaigns[index],
    ...updates,
    updatedAt: new Date().toISOString(),
  };
  save("campaigns");

  res.json({ success: true, data: store.campaigns[index] });
}

function deleteCampaign(req, res) {
  const index = store.campaigns.findIndex((c) => c.id === req.params.id);
  if (index === -1) {
    return res.status(404).json({ success: false, error: "Campaign not found" });
  }

  const [removed] = store.campaigns.splice(index, 1);
  save("campaigns");
  res.json({ success: true, data: removed });
}

module.exports = {
  listCampaigns,
  getCampaign,
  createCampaign,
  updateCampaign,
  deleteCampaign,
};
