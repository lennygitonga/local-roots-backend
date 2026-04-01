const express = require("express");
const router = express.Router();
const Report = require("../models/Report");

// GET all reports
router.get("/", async (req, res) => {
  try {
    const reports = await Report.find().sort({ date: -1 });
    res.json(reports);
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
});

// POST a new report
router.post("/", async (req, res) => {
  try {
    const report = new Report(req.body);
    await report.save();
    res.status(201).json(report);
  } catch (err) {
    res.status(400).json({ message: "Error saving report" });
  }
});

// PATCH resolve a report
router.patch("/:id/resolve", async (req, res) => {
  try {
    const report = await Report.findByIdAndUpdate(
      req.params.id,
      { status: "Resolved" },
      { new: true }
    );
    res.json(report);
  } catch (err) {
    res.status(400).json({ message: "Error resolving report" });
  }
});

module.exports = router;