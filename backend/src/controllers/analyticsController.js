const { buildAnalytics, liveCampaigns } = require("../services/metrics");

function sliceActivity(activity, range) {
  if (range === "7d") return activity.slice(-7);
  if (range === "14d") return activity.slice(-14);
  return activity;
}

function getAnalytics(req, res) {
  const range = req.query.range || "14d";
  const analytics = buildAnalytics();

  res.json({
    success: true,
    data: {
      ...analytics,
      activity: sliceActivity(analytics.activity, range),
      range,
    },
  });
}

function getDashboard(req, res) {
  const campaigns = liveCampaigns();
  const analytics = buildAnalytics();

  res.json({
    success: true,
    data: {
      ...analytics,
      activeCampaigns: campaigns.filter((campaign) => campaign.status === "Active").length,
      recentCampaigns: campaigns.slice(0, 3),
    },
  });
}

module.exports = { getAnalytics, getDashboard };
