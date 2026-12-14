const { store, createId, save } = require("../data/store");
const { isLiveRecord } = require("../data/records");
const { enqueueCampaign } = require("../services/campaignDispatch");
const { mediaKind } = require("../services/uploads");
const { buildAnalytics } = require("../services/metrics");

function listCampaigns(req, res) {
  const { status, q } = req.query;
  let results = store.campaigns.filter(isLiveRecord);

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

  res.json({
    success: true,
    data: results,
    total: results.length,
    kpis: buildAnalytics().campaignKpis,
  });
}

function getCampaign(req, res) {
  const campaign = store.campaigns.find((c) => c.id === req.params.id);
  if (!campaign) {
    return res.status(404).json({ success: false, error: "Campaign not found" });
  }
  res.json({ success: true, data: campaign });
}

function normalizeMedia(media) {
  if (!media || !media.filename) return null;
  const filename = String(media.filename).split(/[/\\]/).pop();
  if (!filename || filename !== media.filename) return null;
  const mimetype = String(media.mimetype || "");
  return {
    filename,
    mimetype,
    originalName: String(media.originalName || filename),
    kind: media.kind || mediaKind(mimetype),
    url: `/uploads/${filename}`,
  };
}

function uploadCampaignMedia(req, res) {
  if (!req.file) {
    return res.status(400).json({ success: false, error: "file is required" });
  }

  const media = {
    filename: req.file.filename,
    mimetype: req.file.mimetype,
    originalName: req.file.originalname,
    kind: mediaKind(req.file.mimetype),
    url: `/uploads/${req.file.filename}`,
  };
  res.status(201).json({ success: true, data: media });
}

function createCampaign(req, res) {
  const { name, segment, channel, status, runAt, message, templateId, media } = req.body;

  if (!name || !segment) {
    return res.status(400).json({
      success: false,
      error: "name and segment are required",
    });
  }

  const attachment = normalizeMedia(media);
  if (!String(message || "").trim() && !attachment) {
    return res.status(400).json({
      success: false,
      error: "Add a message or an attachment",
    });
  }

  const now = new Date().toISOString();
  const scheduled = status === "Scheduled" || Boolean(runAt && status !== "Active");
  const campaignStatus = scheduled ? "Scheduled" : status || "Active";
  const campaign = {
    id: createId(),
    name,
    segment,
    sent: 0,
    delivered: 0,
    read: 0,
    replied: 0,
    failed: 0,
    skipped: 0,
    sentPhones: [],
    status: campaignStatus,
    channel: channel || "WhatsApp",
    runAt: scheduled ? runAt || null : null,
    message: message || "",
    templateId: templateId || null,
    media: attachment,
    sendState: scheduled ? "scheduled" : "pending",
    lastError: null,
    time: scheduled && runAt
      ? new Date(runAt).toLocaleDateString("en-US", { month: "short", day: "2-digit" })
      : "Now",
    createdAt: now,
    updatedAt: now,
  };

  store.campaigns.unshift(campaign);
  save("campaigns");

  if (campaign.sendState === "pending") {
    enqueueCampaign(campaign.id).catch((err) => {
      console.error("Campaign send failed", err);
    });
  }

  res.status(201).json({ success: true, data: campaign });
}

function updateCampaign(req, res) {
  const index = store.campaigns.findIndex((c) => c.id === req.params.id);
  if (index === -1) {
    return res.status(404).json({ success: false, error: "Campaign not found" });
  }

  const allowed = ["name", "segment", "status", "channel", "runAt", "message", "templateId", "media"];
  const updates = {};
  for (const key of allowed) {
    if (req.body[key] !== undefined) updates[key] = req.body[key];
  }
  if (updates.media !== undefined) {
    updates.media = normalizeMedia(updates.media);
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
  uploadCampaignMedia,
};
