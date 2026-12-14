const fs = require("fs");
const { MessageMedia } = require("whatsapp-web.js");
const { store, save } = require("../data/store");
const { isLiveRecord } = require("../data/records");
const { getClient, events } = require("./whatsappClient");
const { resolveUpload } = require("./uploads");
const { recordSend, recordFailure } = require("./messageLog");

const SEND_DELAY_MS = 5000;
const TICK_MS = 30000;

let chain = Promise.resolve();
let timer = null;

function runExclusive(task) {
  const run = chain.then(task, task);
  chain = run.then(
    () => {},
    () => {}
  );
  return run;
}

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function personalize(text, contact) {
  const firstName = String(contact.name || "there").trim().split(/\s+/)[0] || "there";
  return String(text || "")
    .split("{{first_name}}").join(firstName)
    .split("{{company}}").join(contact.company || "");
}

function chatIdFromWid(wid) {
  if (!wid) return null;
  if (typeof wid === "string") return wid;
  return wid._serialized || null;
}

function toWhatsAppNumber(phone) {
  let digits = String(phone || "").replace(/\D/g, "");
  if (digits.startsWith("00")) digits = digits.slice(2);
  if (digits.startsWith("0")) digits = `94${digits.slice(1)}`;
  return digits;
}

function recipientsFor(segment) {
  const withPhone = store.contacts.filter(
    (contact) => isLiveRecord(contact) && String(contact.phone || "").trim()
  );
  if (segment === "Lead finder contacts") {
    return withPhone.filter((contact) => contact.source === "Lead finder");
  }
  return withPhone;
}

function isDue(campaign, now) {
  if (!campaign.sendState || campaign.sendState === "done" || campaign.sendState === "sending") {
    return false;
  }
  if (campaign.sendState === "scheduled") {
    if (!campaign.runAt) return false;
    return new Date(campaign.runAt).getTime() <= now;
  }
  return campaign.sendState === "pending";
}

function touch(campaign) {
  campaign.updatedAt = new Date().toISOString();
  save("campaigns");
}

async function dispatchCampaign(campaignId) {
  const campaign = store.campaigns.find((item) => item.id === campaignId);
  if (!campaign || campaign.sendState === "done" || campaign.sendState === "sending") return;

  const client = getClient();
  if (!client) return;

  const recipients = recipientsFor(campaign.segment);
  if (!recipients.length) {
    campaign.sendState = "done";
    campaign.lastError = "No contacts with a phone number";
    touch(campaign);
    return;
  }

  let mediaPath = null;
  if (campaign.media?.filename) {
    mediaPath = resolveUpload(campaign.media.filename);
    if (!fs.existsSync(mediaPath)) {
      campaign.sendState = "done";
      campaign.lastError = "Campaign media file is missing";
      touch(campaign);
      return;
    }
  }

  campaign.sendState = "sending";
  campaign.status = "Active";
  campaign.lastError = null;
  campaign.sentPhones = Array.isArray(campaign.sentPhones) ? campaign.sentPhones : [];
  campaign.failed = campaign.failed || 0;
  campaign.skipped = campaign.skipped || 0;
  touch(campaign);

  const sentPhones = new Set(campaign.sentPhones);
  const pending = recipients.filter((contact) => !sentPhones.has(toWhatsAppNumber(contact.phone)));

  for (let index = 0; index < pending.length; index += 1) {
    const contact = pending[index];
    const number = toWhatsAppNumber(contact.phone);
    const body = personalize(campaign.message, contact);

    try {
      const chatId = chatIdFromWid(await client.getNumberId(number));
      if (!chatId) {
        campaign.skipped += 1;
      } else if (mediaPath) {
        const media = MessageMedia.fromFilePath(mediaPath);
        const sentMessage = await client.sendMessage(chatId, media, { caption: body });
        recordSend(campaign, sentMessage?.id, number);
      } else if (body.trim()) {
        const sentMessage = await client.sendMessage(chatId, body);
        recordSend(campaign, sentMessage?.id, number);
      } else {
        campaign.skipped += 1;
      }
    } catch (err) {
      recordFailure(campaign);
      campaign.lastError = err.message || "Could not send a WhatsApp message";
      if (!getClient()) {
        campaign.sendState = "pending";
        touch(campaign);
        return;
      }
    }

    touch(campaign);

    if (index < pending.length - 1) {
      await sleep(SEND_DELAY_MS);
    }
  }

  campaign.sendState = "done";
  campaign.status = "Active";
  touch(campaign);
}

function enqueueCampaign(campaignId) {
  return runExclusive(() => dispatchCampaign(campaignId));
}

async function tick() {
  const now = Date.now();
  const due = store.campaigns.filter((campaign) => isDue(campaign, now));
  for (const campaign of due) {
    await runExclusive(() => dispatchCampaign(campaign.id));
  }
}

function recoverInterrupted() {
  let changed = false;
  for (const campaign of store.campaigns) {
    if (campaign.sendState === "sending") {
      campaign.sendState = "pending";
      changed = true;
    }
  }
  if (changed) save("campaigns");
}

events.on("ready", () => {
  tick().catch((err) => {
    console.error("Campaign send after WhatsApp connect failed", err);
  });
});

function startScheduler() {
  if (timer) return;
  recoverInterrupted();
  timer = setInterval(() => {
    tick().catch((err) => {
      console.error("Campaign scheduler failed", err);
    });
  }, TICK_MS);
  if (typeof timer.unref === "function") timer.unref();
}

module.exports = {
  enqueueCampaign,
  startScheduler,
  recipientsFor,
};
