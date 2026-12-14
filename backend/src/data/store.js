const fs = require("fs");
const path = require("path");
const { randomUUID } = require("crypto");

const DATA_DIR = path.join(__dirname, "../../data");

const COLLECTIONS = [
  "campaigns",
  "contacts",
  "leads",
  "discoveredLeads",
  "templates",
  "analytics",
  "settings",
];

const OPTIONAL_COLLECTIONS = new Set(["discoveredLeads"]);

const createId = () => randomUUID();

function filePath(collection) {
  return path.join(DATA_DIR, `${collection}.json`);
}

function ensureDataDir() {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
}

function readCollection(collection) {
  const file = filePath(collection);
  if (!fs.existsSync(file)) {
    if (OPTIONAL_COLLECTIONS.has(collection)) return [];
    throw new Error(`Missing data file: ${file}`);
  }
  return JSON.parse(fs.readFileSync(file, "utf8"));
}

function writeCollection(collection, data) {
  ensureDataDir();
  const file = filePath(collection);
  fs.writeFileSync(file, `${JSON.stringify(data, null, 2)}\n`, "utf8");
}

function loadStore() {
  ensureDataDir();
  const data = {};
  for (const collection of COLLECTIONS) {
    data[collection] = readCollection(collection);
  }
  return data;
}

const store = loadStore();

function save(collection) {
  if (!COLLECTIONS.includes(collection)) {
    throw new Error(`Unknown collection: ${collection}`);
  }
  writeCollection(collection, store[collection]);
}

function saveAll() {
  for (const collection of COLLECTIONS) {
    save(collection);
  }
}

module.exports = {
  store,
  createId,
  save,
  saveAll,
  DATA_DIR,
  COLLECTIONS,
};
