const mongoose = require("mongoose");

const HelpRequestSchema = new mongoose.Schema({
  category: { type: String, required: true },
  description: { type: String, required: true },
  location: { type: String, required: true },
  name: { type: String, default: "Anonymous" },
  expiryDate: { type: Date, default: null },
  status: { type: String, default: "Needs Help" },
  claimed: { type: Boolean, default: false },
  claimedBy: { type: String, default: null },
  date: { type: Date, default: Date.now },
});

module.exports = mongoose.model("HelpRequest", HelpRequestSchema);