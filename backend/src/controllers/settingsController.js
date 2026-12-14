const { store, save } = require("../data/store");
const { getStatus } = require("../services/whatsappClient");
const { buildAnalytics, liveCampaigns, whatsAppStats } = require("../services/metrics");

function getSettings(req, res) {
  const usage = buildAnalytics().usage;
  res.json({
    success: true,
    data: {
      ...store.settings,
      campaignCount: liveCampaigns().length,
      usage,
    },
  });
}

function updateProfile(req, res) {
  const allowed = ["firstName", "lastName", "email", "timezone", "language"];
  const updates = {};
  for (const key of allowed) {
    if (req.body[key] !== undefined) updates[key] = req.body[key];
  }

  store.settings.profile = { ...store.settings.profile, ...updates };
  save("settings");
  res.json({ success: true, data: store.settings.profile });
}

function getWhatsApp(req, res) {
  res.json({
    success: true,
    data: {
      ...store.settings.whatsapp,
      ...whatsAppStats(getStatus()),
    },
  });
}

function updateWhatsApp(req, res) {
  const allowed = ["connected", "phone", "qualityRating", "dailyLimit", "usedToday", "healthScore"];
  const updates = {};
  for (const key of allowed) {
    if (req.body[key] !== undefined) updates[key] = req.body[key];
  }

  store.settings.whatsapp = { ...store.settings.whatsapp, ...updates };
  save("settings");
  res.json({ success: true, data: store.settings.whatsapp });
}

module.exports = { getSettings, updateProfile, getWhatsApp, updateWhatsApp };
