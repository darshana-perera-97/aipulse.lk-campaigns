const { store } = require("../data/store");
const { isLiveRecord } = require("../data/records");

const CHANNEL_COLORS = {
  WhatsApp: "#1877F2",
  Messenger: "#5B9EFF",
  Instagram: "#A8C7FA",
  Email: "#D0D7DE",
};
const FUNNEL_FILLS = ["#1877F2", "#5B9EFF", "#6BA6F5", "#A8C7FA", "#8BB8F8", "#C5D9F8"];
const HEAT_HOURS = [8, 10, 12, 14, 16];
const WEEKDAYS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
const HEAT_LABELS = ["8–9 AM", "10–11 AM", "12–1 PM", "2–3 PM", "4–5 PM"];

function liveCampaigns() {
  return store.campaigns.filter(isLiveRecord);
}

function liveContacts() {
  return store.contacts.filter(isLiveRecord);
}

function dayKey(value) {
  const date = value instanceof Date ? value : new Date(value);
  if (Number.isNaN(date.getTime())) return "";
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${date.getFullYear()}-${month}-${day}`;
}

function formatDay(date) {
  return date.toLocaleDateString("en-US", { month: "short", day: "numeric" });
}

function formatCount(value) {
  return Number(value || 0).toLocaleString("en-US");
}

function percent(part, total) {
  if (!total) return 0;
  return Math.round((part / total) * 1000) / 10;
}

function bar(value) {
  const number = Math.max(0, Math.min(100, Number(value) || 0));
  return `${number}%`;
}

function changeLabel(current, previous) {
  if (!previous && !current) return "0%";
  if (!previous) return "New";
  const delta = Math.round((((current - previous) / previous) * 100) * 10) / 10;
  return `${delta > 0 ? "+" : ""}${delta}%`;
}

function startOfDay(date) {
  const next = new Date(date);
  next.setHours(0, 0, 0, 0);
  return next;
}

function campaignEvents(campaigns) {
  const rows = [];
  for (const campaign of campaigns) {
    for (const event of campaign.events || []) {
      if (event?.at && event?.type) rows.push(event);
    }
  }
  return rows;
}

function countEvents(events, type, start, end) {
  return events.reduce((total, event) => {
    if (event.type !== type) return total;
    const time = new Date(event.at).getTime();
    if (Number.isNaN(time) || time < start || time >= end) return total;
    return total + (event.count || 1);
  }, 0);
}

function deliveredCount(campaign) {
  if (typeof campaign.deliveredCount === "number") return campaign.deliveredCount;
  return (campaign.events || []).filter((event) => event.type === "delivered").length;
}

function readCount(campaign) {
  if (typeof campaign.readCount === "number") return campaign.readCount;
  return (campaign.events || []).filter((event) => event.type === "read").length;
}

function activitySeries(events, days) {
  const today = startOfDay(new Date());
  const buckets = [];
  for (let offset = days - 1; offset >= 0; offset -= 1) {
    const date = new Date(today);
    date.setDate(today.getDate() - offset);
    buckets.push({ key: dayKey(date), date: formatDay(date), sent: 0, read: 0, replied: 0 });
  }
  const index = new Map(buckets.map((bucket) => [bucket.key, bucket]));
  for (const event of events) {
    const bucket = index.get(dayKey(event.at));
    if (!bucket) continue;
    const amount = event.count || 1;
    if (event.type === "sent") bucket.sent += amount;
    if (event.type === "read") bucket.read += amount;
    if (event.type === "replied") bucket.replied += amount;
  }
  return buckets.map(({ date, sent, read, replied }) => ({ date, sent, read, replied }));
}

function regionOf(place) {
  const parts = String(place || "")
    .split(",")
    .map((part) => part.trim())
    .filter(Boolean);
  return parts.length ? parts[parts.length - 1] : "Unknown";
}

function heatSlot(date) {
  const hour = date.getHours();
  let slot = 0;
  for (let index = 0; index < HEAT_HOURS.length; index += 1) {
    if (Math.abs(hour - HEAT_HOURS[index]) < Math.abs(hour - HEAT_HOURS[slot])) slot = index;
  }
  if (Math.abs(hour - HEAT_HOURS[slot]) > 2) return -1;
  const column = (date.getDay() + 6) % 7;
  return { slot, column };
}

function buildHeatmap(events) {
  const grid = HEAT_HOURS.map(() => [0, 0, 0, 0, 0, 0, 0]);
  for (const event of events) {
    if (event.type !== "sent" && event.type !== "replied") continue;
    const date = new Date(event.at);
    if (Number.isNaN(date.getTime())) continue;
    const point = heatSlot(date);
    if (point === -1) continue;
    grid[point.slot][point.column] += event.count || 1;
  }
  const max = Math.max(...grid.flat(), 0);
  return {
    grid: grid.map((row) => row.map((value) => (max ? value / max : 0))),
    counts: grid,
  };
}

function bestWindow(counts) {
  let best = 0;
  let slot = 0;
  let column = 0;
  counts.forEach((row, rowIndex) => {
    row.forEach((value, columnIndex) => {
      if (value > best) {
        best = value;
        slot = rowIndex;
        column = columnIndex;
      }
    });
  });
  if (!best) return "Not enough sends yet";
  const day = WEEKDAYS[(column + 1) % 7];
  return `${day}, ${HEAT_LABELS[slot]}`;
}

function sourceBreakdown(contacts) {
  const groups = new Map();
  for (const contact of contacts) {
    const name = contact.source || "Manual";
    groups.set(name, (groups.get(name) || 0) + 1);
  }
  const total = contacts.length || 1;
  return [...groups.entries()].map(([name, value]) => ({
    name,
    value,
    pct: `${Math.round((value / total) * 100)}%`,
  }));
}

function leadBars(contacts, discovered) {
  const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
  const counts = days.map((day) => ({ day, leads: 0 }));
  const stamp = (value) => {
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) return;
    counts[(date.getDay() + 6) % 7].leads += 1;
  };
  contacts.forEach((contact) => stamp(contact.addedAt));
  if (!contacts.length) discovered.forEach((lead) => stamp(lead.searchedAt));
  return counts;
}

function audienceGrowth(contacts) {
  const today = startOfDay(new Date());
  const months = [];
  for (let offset = 5; offset >= 0; offset -= 1) {
    const date = new Date(today.getFullYear(), today.getMonth() - offset, 1);
    const end = new Date(date.getFullYear(), date.getMonth() + 1, 1);
    const included = contacts.filter((contact) => {
      const added = new Date(contact.addedAt || 0);
      return !Number.isNaN(added.getTime()) && added < end;
    });
    months.push({
      month: date.toLocaleDateString("en-US", { month: "short" }),
      contacts: included.length,
      verified: included.filter((contact) => String(contact.phone || "").trim()).length,
    });
  }
  return months;
}

function weeklyResults(events, contacts) {
  const today = startOfDay(new Date());
  const weeks = [];
  for (let offset = 5; offset >= 0; offset -= 1) {
    const start = new Date(today);
    start.setDate(today.getDate() - offset * 7 - 6);
    const end = new Date(start);
    end.setDate(start.getDate() + 7);
    weeks.push({
      week: `W${6 - offset}`,
      sent: countEvents(events, "sent", start.getTime(), end.getTime()),
      leads: contacts.filter((contact) => {
        const added = new Date(contact.addedAt || 0).getTime();
        return added >= start.getTime() && added < end.getTime();
      }).length,
    });
  }
  return weeks;
}

function channelMix(campaigns) {
  const totals = new Map();
  let sent = 0;
  for (const campaign of campaigns) {
    const amount = campaign.sent || 0;
    const name = campaign.channel || "WhatsApp";
    totals.set(name, (totals.get(name) || 0) + amount);
    sent += amount;
  }
  if (!sent) {
    return campaigns.length
      ? [{ name: "WhatsApp", value: 100, color: CHANNEL_COLORS.WhatsApp }]
      : [];
  }
  return [...totals.entries()].map(([name, value]) => ({
    name,
    value: Math.round((value / sent) * 100),
    color: CHANNEL_COLORS[name] || "#8a8d91",
  }));
}

function buildAnalytics() {
  const campaigns = liveCampaigns();
  const contacts = liveContacts();
  const discovered = store.discoveredLeads || [];
  const events = campaignEvents(campaigns);
  const now = startOfDay(new Date());
  const weekAgo = new Date(now);
  weekAgo.setDate(now.getDate() - 7);
  const twoWeeksAgo = new Date(now);
  twoWeeksAgo.setDate(now.getDate() - 14);
  const tomorrow = new Date(now);
  tomorrow.setDate(now.getDate() + 1);

  const sent = campaigns.reduce((total, campaign) => total + (campaign.sent || 0), 0);
  const delivered = campaigns.reduce((total, campaign) => total + deliveredCount(campaign), 0);
  const read = campaigns.reduce((total, campaign) => total + readCount(campaign), 0);
  const replied = campaigns.reduce((total, campaign) => total + (campaign.replied || 0), 0);
  const failed = campaigns.reduce((total, campaign) => total + (campaign.failed || 0), 0);
  const skipped = campaigns.reduce((total, campaign) => total + (campaign.skipped || 0), 0);
  const attempts = sent + failed + skipped;
  const withPhone = contacts.filter((contact) => String(contact.phone || "").trim());
  const leadContacts = contacts.filter((contact) => contact.source === "Lead finder");
  const recentSent = countEvents(events, "sent", weekAgo.getTime(), tomorrow.getTime());
  const previousSent = countEvents(events, "sent", twoWeeksAgo.getTime(), weekAgo.getTime());
  const recentRead = countEvents(events, "read", weekAgo.getTime(), tomorrow.getTime());
  const previousRead = countEvents(events, "read", twoWeeksAgo.getTime(), weekAgo.getTime());
  const recentReplies = countEvents(events, "replied", weekAgo.getTime(), tomorrow.getTime());
  const previousReplies = countEvents(events, "replied", twoWeeksAgo.getTime(), weekAgo.getTime());
  const deliveryRate = percent(delivered, sent);
  const readRate = percent(read, sent);
  const replyRate = percent(replied, sent);
  const recentReadRate = percent(recentRead, recentSent);
  const previousReadRate = percent(previousRead, previousSent);
  const lists = new Set(contacts.map((contact) => contact.source || "Manual")).size;
  const addedThisWeek = contacts.filter((contact) => new Date(contact.addedAt || 0) >= weekAgo).length;
  const heat = buildHeatmap(events);
  const active = campaigns.filter((campaign) => campaign.status === "Active").length;

  return {
    kpis: {
      deliveryRate,
      readRate,
      replyRate,
      conversionRate: percent(leadContacts.length, discovered.length || contacts.length),
    },
    leadFinderEstimate: discovered.length,
    bestSendWindow: bestWindow(heat.counts),
    dashboardKpis: [
      { label: "Messages sent", value: formatCount(sent), change: changeLabel(recentSent, previousSent), bar: bar(sent ? 100 : 0) },
      { label: "Read rate", value: `${readRate}%`, change: changeLabel(recentReadRate, previousReadRate), bar: bar(readRate) },
      { label: "Replies", value: formatCount(replied), change: changeLabel(recentReplies, previousReplies), bar: bar(replyRate) },
      { label: "Leads found", value: formatCount(discovered.length), change: discovered.length ? "Live" : "0", bar: bar(discovered.length ? 100 : 0) },
    ],
    analyticsKpis: [
      { label: "Delivery rate", value: `${deliveryRate}%`, change: sent ? "Live" : "0%", bar: bar(deliveryRate) },
      { label: "Read rate", value: `${readRate}%`, change: changeLabel(recentReadRate, previousReadRate), bar: bar(readRate) },
      { label: "Reply rate", value: `${replyRate}%`, change: changeLabel(recentReplies, previousReplies), bar: bar(replyRate) },
      {
        label: "Saved from search",
        value: formatCount(leadContacts.length),
        change: discovered.length ? `${percent(leadContacts.length, discovered.length)}%` : "0%",
        bar: bar(percent(leadContacts.length, discovered.length)),
      },
    ],
    campaignKpis: [
      { label: "All campaigns", value: formatCount(campaigns.length), change: campaigns.length ? "Live" : "0", bar: bar(campaigns.length ? 100 : 0) },
      { label: "Messages sent", value: formatCount(sent), change: changeLabel(recentSent, previousSent), bar: bar(sent ? 100 : 0) },
      { label: "Avg. read rate", value: `${readRate}%`, change: changeLabel(recentReadRate, previousReadRate), bar: bar(readRate) },
      { label: "Active now", value: formatCount(active), change: active ? "Live" : "0", bar: bar(campaigns.length ? (active / campaigns.length) * 100 : 0) },
    ],
    contactsSummary: {
      total: contacts.length,
      totalChange: addedThisWeek ? `+${addedThisWeek} this week` : "0 this week",
      whatsappVerified: withPhone.length,
      verifiedRate: `${percent(withPhone.length, contacts.length)}%`,
      lists,
      listsChange: lists ? `${lists} sources` : "0 sources",
    },
    activity: activitySeries(events, 30),
    performance: [
      { name: "Delivered", value: delivered, color: "#1877F2" },
      { name: "Read", value: read, color: "#5B9EFF" },
      { name: "Replied", value: replied, color: "#A8C7FA" },
    ],
    leadSourceBars: leadBars(contacts, discovered),
    leadSources: sourceBreakdown(contacts),
    sendTimeHeatmap: heat.grid,
    campaignCompare: campaigns.slice(0, 6).map((campaign) => ({
      name: String(campaign.name || "Campaign").slice(0, 18),
      sent: campaign.sent || 0,
      read: readCount(campaign),
      replied: campaign.replied || 0,
    })),
    channelMix: channelMix(campaigns),
    funnel: [
      { stage: "Leads found", value: discovered.length, fill: FUNNEL_FILLS[0] },
      { stage: "Contacts", value: contacts.length, fill: FUNNEL_FILLS[1] },
      { stage: "Sent", value: sent, fill: FUNNEL_FILLS[2] },
      { stage: "Delivered", value: delivered, fill: FUNNEL_FILLS[3] },
      { stage: "Read", value: read, fill: FUNNEL_FILLS[4] },
      { stage: "Replied", value: replied, fill: FUNNEL_FILLS[5] },
    ],
    regions: [...contacts.reduce((groups, contact) => {
      const region = regionOf(contact.place);
      const current = groups.get(region) || { region, leads: 0, readRate: 0 };
      current.leads += 1;
      groups.set(region, current);
      return groups;
    }, new Map()).values()]
      .sort((left, right) => right.leads - left.leads)
      .slice(0, 5)
      .map((region) => ({ ...region, rate: readRate })),
    audienceGrowth: audienceGrowth(contacts),
    spendResults: weeklyResults(events, contacts),
    qualityRadar: [
      { metric: "Delivery", score: deliveryRate },
      { metric: "Read", score: readRate },
      { metric: "Reply", score: replyRate },
      { metric: "Reach", score: percent(sent, attempts) },
      { metric: "Saved", score: percent(leadContacts.length, Math.max(discovered.length, contacts.length)) },
      { metric: "Verified", score: percent(withPhone.length, contacts.length) },
    ],
    usage: {
      sent,
      contacts: contacts.length,
      readRate: `${readRate}%`,
      readRateValue: readRate,
    },
    attempts,
    sentToday: countEvents(events, "sent", now.getTime(), tomorrow.getTime()),
    failedToday: countEvents(events, "failed", now.getTime(), tomorrow.getTime()),
  };
}

function whatsAppStats(session) {
  const analytics = buildAnalytics();
  const connected = session?.status === "ready";
  const health = analytics.attempts ? Math.round(percent(analytics.usage.sent, analytics.attempts)) : null;
  let qualityRating = "—";
  if (health != null && health >= 90) qualityRating = "High";
  else if (health != null && health >= 70) qualityRating = "Medium";
  else if (health != null) qualityRating = "Low";

  return {
    connected,
    phone: connected ? session.phone || "" : "",
    qualityRating,
    usedToday: analytics.sentToday,
    failedToday: analytics.failedToday,
    healthScore: health == null ? null : health,
  };
}

module.exports = {
  liveCampaigns,
  liveContacts,
  buildAnalytics,
  whatsAppStats,
};
