const express = require("express");
const router = express.Router();
const HelpRequest = require("../models/HelpRequest");

// GET all help requests
router.get("/", async (req, res) => {
  try {
    const requests = await HelpRequest.find().sort({ date: -1 });
    res.json(requests);
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
});

// POST a new help request
router.post("/", async (req, res) => {
  try {
    const request = new HelpRequest(req.body);
    await request.save();
    res.status(201).json(request);
  } catch (err) {
    res.status(400).json({ message: "Error saving request" });
  }
});

// PATCH claim a help request
router.patch("/:id/claim", async (req, res) => {
  try {
    const request = await HelpRequest.findByIdAndUpdate(
      req.params.id,
      { claimed: true, status: "Claimed", claimedBy: req.body.claimedBy },
      { new: true }
    );
    res.json(request);
  } catch (err) {
    res.status(400).json({ message: "Error claiming request" });
  }
});

// DELETE a help request
router.delete("/:id", async (req, res) => {
  try {
    await HelpRequest.findByIdAndDelete(req.params.id);
    res.json({ message: "Request deleted" });
  } catch (err) {
    res.status(400).json({ message: "Error deleting request" });
  }
});

module.exports = router;