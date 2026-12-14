const fs = require("fs");
const path = require("path");
const multer = require("multer");

const UPLOAD_DIR = path.join(__dirname, "../../uploads");
const MAX_BYTES = 16 * 1024 * 1024;

const ALLOWED = new Set([
  "image/jpeg",
  "image/png",
  "image/webp",
  "image/gif",
  "video/mp4",
  "video/quicktime",
  "video/webm",
  "audio/mpeg",
  "audio/ogg",
  "audio/wav",
  "audio/mp4",
  "audio/aac",
  "audio/webm",
  "application/pdf",
  "application/msword",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
  "application/vnd.ms-excel",
  "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
]);

function ensureUploadDir() {
  if (!fs.existsSync(UPLOAD_DIR)) {
    fs.mkdirSync(UPLOAD_DIR, { recursive: true });
  }
}

function mediaKind(mimetype) {
  if (mimetype.startsWith("image/")) return "image";
  if (mimetype.startsWith("video/")) return "video";
  if (mimetype.startsWith("audio/")) return "audio";
  return "document";
}

function resolveUpload(filename) {
  const safe = path.basename(String(filename || ""));
  if (!safe || safe !== filename) {
    const error = new Error("Invalid media file");
    error.status = 400;
    throw error;
  }
  return path.join(UPLOAD_DIR, safe);
}

const storage = multer.diskStorage({
  destination(req, file, callback) {
    ensureUploadDir();
    callback(null, UPLOAD_DIR);
  },
  filename(req, file, callback) {
    const ext = path.extname(file.originalname || "").toLowerCase().slice(0, 10);
    const safeExt = /^\.[a-z0-9]+$/.test(ext) ? ext : "";
    callback(null, `${Date.now()}-${Math.random().toString(36).slice(2, 10)}${safeExt}`);
  },
});

const upload = multer({
  storage,
  limits: { fileSize: MAX_BYTES },
  fileFilter(req, file, callback) {
    if (!ALLOWED.has(file.mimetype)) {
      const error = new Error("Upload an image, video, audio file, or document");
      error.status = 400;
      callback(error);
      return;
    }
    callback(null, true);
  },
});

module.exports = {
  UPLOAD_DIR,
  upload,
  mediaKind,
  resolveUpload,
};
