const mongoose = require("mongoose");

const ReportSchema = new mongoose.Schema({
  type: { type: String, required: true },
  description: { type: String, required: true },
  location: { type: String, required: true },
  urgency: { type: String, required: true },
  name: { type: String, default: "Anonymous" },
  status: { type: String, default: "Open" },
  date: { type: Date, default: Date.now },
});

module.exports = mongoose.model("Report", ReportSchema);const mongoose = require("mongoose");

const ReportSchema = new mongoose.Schema({
  type: { type: String, required: true },
  description: { type: String, required: true },
  location: { type: String, required: true },
  urgency: { type: String, required: true },
  name: { type: String, default: "Anonymous" },
  status: { type: String, default: "Open" },
  date: { type: Date, default: Date.now },
});

module.exports = mongoose.model("Report", ReportSchema);