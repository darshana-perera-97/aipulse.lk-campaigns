const { store, createId, save } = require("../data/store");

function listTemplates(req, res) {
  const { tag } = req.query;
  let results = [...store.templates];

  if (tag && tag !== "All") {
    results = results.filter((t) => t.tag === tag);
  }

  res.json({ success: true, data: results, total: results.length });
}

function getTemplate(req, res) {
  const template = store.templates.find((t) => t.id === req.params.id);
  if (!template) {
    return res.status(404).json({ success: false, error: "Template not found" });
  }
  res.json({ success: true, data: template });
}

function createTemplate(req, res) {
  const { title, tag, text } = req.body;

  if (!title || !text) {
    return res.status(400).json({
      success: false,
      error: "title and text are required",
    });
  }

  const template = {
    id: createId(),
    title,
    tag: tag || "Marketing",
    text,
    usedCount: 0,
    createdAt: new Date().toISOString(),
  };

  store.templates.unshift(template);
  save("templates");
  res.status(201).json({ success: true, data: template });
}

function updateTemplate(req, res) {
  const index = store.templates.findIndex((t) => t.id === req.params.id);
  if (index === -1) {
    return res.status(404).json({ success: false, error: "Template not found" });
  }

  const allowed = ["title", "tag", "text"];
  const updates = {};
  for (const key of allowed) {
    if (req.body[key] !== undefined) updates[key] = req.body[key];
  }

  store.templates[index] = { ...store.templates[index], ...updates };
  save("templates");
  res.json({ success: true, data: store.templates[index] });
}

function deleteTemplate(req, res) {
  const index = store.templates.findIndex((t) => t.id === req.params.id);
  if (index === -1) {
    return res.status(404).json({ success: false, error: "Template not found" });
  }

  const [removed] = store.templates.splice(index, 1);
  save("templates");
  res.json({ success: true, data: removed });
}

module.exports = {
  listTemplates,
  getTemplate,
  createTemplate,
  updateTemplate,
  deleteTemplate,
};
