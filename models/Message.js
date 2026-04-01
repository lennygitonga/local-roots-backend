const mongoose = require("mongoose");

const MessageSchema = new mongoose.Schema({
  type: { type: String, enum: ["public", "private"], default: "public" },
  conversationId: { type: String, default: null },
  from: { type: String, required: true },
  text: { type: String, required: true },
  time: { type: String },
  date: { type: Date, default: Date.now },
});

module.exports = mongoose.model("Message", MessageSchema);