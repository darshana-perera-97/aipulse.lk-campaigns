const { store, save } = require("../data/store");
const { isLiveRecord } = require("../data/records");

function messageKey(id) {
  if (!id) return null;
  if (typeof id === "string") return id;
  return id._serialized || null;
}

function samePhone(left, right) {
  if (!left || !right) return false;
  if (left === right) return true;
  if (left.length >= 8 && right.endsWith(left)) return true;
  if (right.length >= 8 && left.endsWith(right)) return true;
  return false;
}

function percent(part, total) {
  if (!total) return 0;
  return Math.round((part / total) * 1000) / 10;
}

function ensure(campaign) {
  if (!campaign.messages || typeof campaign.messages !== "object") campaign.messages = {};
  if (!Array.isArray(campaign.events)) campaign.events = [];
  if (!Array.isArray(campaign.sentPhones)) campaign.sentPhones = [];
  if (!Array.isArray(campaign.repliedPhones)) campaign.repliedPhones = [];
}

function refreshCounts(campaign) {
  const messages = Object.values(campaign.messages || {});
  const delivered = messages.filter((row) => row.ack >= 2).length;
  const read = messages.filter((row) => row.ack >= 3).length;
  campaign.sent = messages.length || campaign.sentPhones.length;
  campaign.deliveredCount = delivered;
  campaign.readCount = read;
  campaign.delivered = percent(delivered, campaign.sent);
  campaign.read = percent(read, campaign.sent);
  campaign.replied = campaign.repliedPhones.length;
}

function recordSend(campaign, messageId, phone) {
  ensure(campaign);
  const key = messageKey(messageId) || `${phone}-${Date.now()}`;
  campaign.messages[key] = {
    phone,
    ack: 1,
    at: new Date().toISOString(),
  };
  if (phone && !campaign.sentPhones.includes(phone)) campaign.sentPhones.push(phone);
  campaign.events.push({ at: new Date().toISOString(), type: "sent" });
  refreshCounts(campaign);
  campaign.updatedAt = new Date().toISOString();
  save("campaigns");
}

function recordFailure(campaign) {
  ensure(campaign);
  campaign.failed = (campaign.failed || 0) + 1;
  campaign.events.push({ at: new Date().toISOString(), type: "failed" });
  campaign.updatedAt = new Date().toISOString();
  save("campaigns");
}

function recordAck(messageId, ack) {
  const key = messageKey(messageId);
  const next = Number(ack);
  if (!key || !Number.isFinite(next)) return;

  for (const campaign of store.campaigns) {
    const row = campaign.messages?.[key];
    if (!row || next <= row.ack) continue;
    const wasDelivered = row.ack >= 2;
    const wasRead = row.ack >= 3;
    row.ack = next;
    ensure(campaign);
    if (!wasDelivered && next >= 2) campaign.events.push({ at: new Date().toISOString(), type: "delivered" });
    if (!wasRead && next >= 3) campaign.events.push({ at: new Date().toISOString(), type: "read" });
    refreshCounts(campaign);
    campaign.updatedAt = new Date().toISOString();
    save("campaigns");
    return;
  }
}

function recordReply(from) {
  const raw = String(from || "");
  if (raw.includes("@g.us")) return;
  const digits = raw.split("@")[0].replace(/\D/g, "");
  if (!digits) return;

  let changed = false;
  for (const campaign of store.campaigns) {
    if (!isLiveRecord(campaign)) continue;
    const phones = campaign.sentPhones || [];
    if (!phones.some((phone) => samePhone(phone, digits))) continue;
    ensure(campaign);
    if (campaign.repliedPhones.some((phone) => samePhone(phone, digits))) continue;
    campaign.repliedPhones.push(digits);
    campaign.events.push({ at: new Date().toISOString(), type: "replied" });
    refreshCounts(campaign);
    campaign.updatedAt = new Date().toISOString();
    changed = true;
  }
  if (changed) save("campaigns");
}

module.exports = { recordSend, recordAck, recordReply, recordFailure };
