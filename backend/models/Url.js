const mongoose = require("mongoose");

const schema = new mongoose.Schema({
  originalUrl: String,
  shortCode: { type: String, unique: true },
  clicks: { type: Number, default: 0 }
}, { timestamps: true });

module.exports = mongoose.model("Url", schema);