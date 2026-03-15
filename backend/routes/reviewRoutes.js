const express = require("express");
const router = express.Router();
const Review = require("../models/review");

// ✅ ADD REVIEW
router.post("/", async (req, res) => {
  try {
    const review = await Review.create(req.body);
    res.json(review);
  } catch (err) {
    res.status(500).send(err.message);
  }
});

// ✅ GET REVIEWS BY APP ID
router.get("/:appId", async (req, res) => {
  try {
    const reviews = await Review.find({ appId: req.params.appId });
    res.json(reviews);
  } catch (err) {
    res.status(500).send(err.message);
  }
});

module.exports = router;