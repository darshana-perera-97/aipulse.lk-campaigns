const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

function isLiveRecord(record) {
  return Boolean(record && UUID_RE.test(String(record.id || "")));
}

module.exports = { isLiveRecord };
