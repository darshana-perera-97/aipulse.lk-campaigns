const { store } = require("../data/store");

function getAnalytics(req, res) {
  const range = req.query.range || "14d";
  const activity = store.analytics.activity;

  let sliced = activity;
  if (range === "7d") sliced = activity.slice(-7);
  if (range === "30d") sliced = activity;

  res.json({
    success: true,
    data: {
      ...store.analytics,
      activity: sliced,
      range,
      campaignCompare: store.campaigns.map((c) => ({
        name: c.name,
        sent: c.sent,
        read: Math.round((c.sent * c.read) / 100) || 0,
        replied: c.replied,
      })),
    },
  });
}

function getDashboard(req, res) {
  const activeCampaigns = store.campaigns.filter((c) => c.status === "Active").length;
  const totalSent = store.campaigns.reduce((sum, c) => sum + c.sent, 0);

  res.json({
    success: true,
    data: {
      kpis: [
        { label: "Messages sent", value: totalSent, change: "+12.4%" },
        { label: "Delivery rate", value: `${store.analytics.kpis.deliveryRate}%`, change: "+2.1%" },
        { label: "Qualified leads", value: store.analytics.funnel.find((f) => f.stage === "Qualified")?.value || 0, change: "+16.8%" },
        { label: "Active campaigns", value: activeCampaigns, change: "Live" },
      ],
      activity: store.analytics.activity,
      performance: store.analytics.performance,
      leadSources: store.analytics.leadSources,
      recentCampaigns: store.campaigns.slice(0, 3),
      channelMix: store.analytics.channelMix,
      funnel: store.analytics.funnel,
      regions: store.analytics.regions,
      sendTimeHeatmap: store.analytics.sendTimeHeatmap,
      bestSendWindow: store.analytics.bestSendWindow,
    },
  });
}

module.exports = { getAnalytics, getDashboard };
