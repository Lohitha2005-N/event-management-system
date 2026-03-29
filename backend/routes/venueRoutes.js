const express = require("express");
const router = express.Router();
const Venue = require("../models/Venue");

// ✅ ADD
router.post("/", async (req, res) => {
  try {
    const venue = new Venue(req.body);
    await venue.save();

    res.json(venue);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ✅ GET ALL
router.get("/", async (req, res) => {
  const data = await Venue.find();
  res.json(data);
});

// ✅ DELETE
router.delete("/:id", async (req, res) => {
  await Venue.findByIdAndDelete(req.params.id);
  res.json({ message: "Deleted" });
});

module.exports = router;