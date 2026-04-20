const Url = require("../models/Url");
const generateCode = require("../utils/generateCode");

exports.create = async (req, res) => {
  const { originalUrl, customCode } = req.body;

  let code = customCode || generateCode();

  // Check if custom code already exists
  const exists = await Url.findOne({ shortCode: code });
  if (exists) {
    return res.status(400).json({ error: "Short code already in use" });
  }

  const url = await Url.create({
    originalUrl,
    shortCode: code
  });

  res.json({
    shortUrl: `${process.env.BASE_URL}/${code}`
  });
};
exports.redirect = async (req, res) => {
  const url = await Url.findOne({ shortCode: req.params.code });
  if (!url) return res.status(404).send("Not found");

  url.clicks++;
  await url.save();

  res.redirect(url.originalUrl);
};

exports.getAll = async (req, res) => {
  const urls = await Url.find().sort({ createdAt: -1 });
  res.json(urls);
};

exports.delete = async (req, res) => {
  await Url.findByIdAndDelete(req.params.id);
  res.json({ msg: "Deleted" });
};

exports.health = (req, res) => res.send("OK");