const express = require("express");
const router = express.Router();
const Message = require("../models/Message");

// GET all public messages
router.get("/public", async (req, res) => {
  try {
    const messages = await Message.find({ type: "public" }).sort({ date: 1 });
    res.json(messages);
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
});

// GET private messages by conversationId
router.get("/private/:conversationId", async (req, res) => {
  try {
    const messages = await Message.find({
      type: "private",
      conversationId: req.params.conversationId,
    }).sort({ date: 1 });
    res.json(messages);
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
});

// POST a new message
router.post("/", async (req, res) => {
  try {
    const message = new Message(req.body);
    await message.save();
    res.status(201).json(message);
  } catch (err) {
    res.status(400).json({ message: "Error saving message" });
  }
});

module.exports = router;