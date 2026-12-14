const { EventEmitter } = require("events");
const fs = require("fs");
const path = require("path");
const qrcode = require("qrcode");
const { Client, LocalAuth } = require("whatsapp-web.js");
const env = require("../config/env");
const { store, save } = require("../data/store");
const { recordAck, recordReply } = require("./messageLog");

const AUTH_PATH = path.join(__dirname, "../../.wwebjs_auth");
const events = new EventEmitter();

const state = {
  status: "disconnected",
  qrDataUrl: null,
  phone: null,
  pushname: null,
  error: null,
  client: null,
};

let startPromise = null;

function hasSavedSession() {
  return fs.existsSync(path.join(AUTH_PATH, "session"));
}

function getStatus() {
  return {
    status: state.status,
    qrDataUrl: state.status === "qr" ? state.qrDataUrl : null,
    phone: state.phone,
    pushname: state.pushname,
    error: state.error,
  };
}

function syncSettings(connected) {
  if (!store.settings?.whatsapp) return;
  store.settings.whatsapp = {
    ...store.settings.whatsapp,
    connected: Boolean(connected),
    ...(connected && state.phone ? { phone: state.phone } : {}),
  };
  save("settings");
}

function attach(client) {
  client.on("qr", async (qr) => {
    try {
      state.qrDataUrl = await qrcode.toDataURL(qr);
      state.status = "qr";
      state.error = null;
    } catch (err) {
      state.status = "error";
      state.error = err.message || "Could not render the WhatsApp QR code";
    }
  });

  client.on("ready", () => {
    const user = client.info?.wid?.user;
    state.status = "ready";
    state.qrDataUrl = null;
    state.error = null;
    state.phone = user ? `+${user}` : null;
    state.pushname = client.info?.pushname || null;
    syncSettings(true);
    events.emit("ready");
  });

  client.on("auth_failure", (message) => {
    state.status = "error";
    state.error = String(message || "WhatsApp authentication failed");
    state.qrDataUrl = null;
  });

  client.on("message_ack", (message, ack) => {
    try {
      recordAck(message?.id, ack);
    } catch (err) {
      console.error("Could not record WhatsApp delivery", err);
    }
  });

  client.on("message", (message) => {
    if (!message || message.fromMe) return;
    try {
      recordReply(message.from);
    } catch (err) {
      console.error("Could not record WhatsApp reply", err);
    }
  });

  client.on("disconnected", (reason) => {
    state.status = "disconnected";
    state.qrDataUrl = null;
    state.phone = null;
    state.pushname = null;
    state.client = null;
    if (reason && reason !== "LOGOUT") {
      state.error = `WhatsApp disconnected (${reason})`;
    }
    syncSettings(false);
  });
}

function startSession() {
  if (state.client && ["initializing", "qr", "ready"].includes(state.status)) {
    return Promise.resolve(getStatus());
  }
  if (startPromise) {
    return startPromise.then(() => getStatus());
  }

  state.status = "initializing";
  state.error = null;
  state.qrDataUrl = null;

  const client = new Client({
    authStrategy: new LocalAuth({ dataPath: AUTH_PATH }),
    puppeteer: {
      headless: true,
      args: ["--no-sandbox", "--disable-setuid-sandbox", "--disable-dev-shm-usage"],
      ...(env.chromePath ? { executablePath: env.chromePath } : {}),
    },
  });

  state.client = client;
  attach(client);

  startPromise = client
    .initialize()
    .catch((err) => {
      state.status = "error";
      state.error = err.message || "Could not start WhatsApp";
      state.client = null;
    })
    .finally(() => {
      startPromise = null;
    });

  return Promise.resolve(getStatus());
}

async function logout() {
  const client = state.client;
  state.client = null;
  state.status = "disconnected";
  state.qrDataUrl = null;
  state.phone = null;
  state.pushname = null;
  state.error = null;

  if (client) {
    try {
      await client.logout();
    } catch {
      try {
        await client.destroy();
      } catch {
        // Session files may already be gone.
      }
    }
  }

  syncSettings(false);
  return getStatus();
}

function getClient() {
  if (state.status !== "ready" || !state.client) return null;
  return state.client;
}

module.exports = {
  startSession,
  logout,
  getStatus,
  getClient,
  hasSavedSession,
  events,
  AUTH_PATH,
};
