const express = require("express");
const router = express.Router();
const Enrollment = require("../models/Enrollment");

/* 🔹 POST ENROLL */
router.post("/", async (req, res) => {
  try {
    const { userId, programId } = req.body;

    const exists = await Enrollment.findOne({ userId, programId });

    if (exists) {
      return res.status(400).json({
        success: false,
        message: "Already enrolled",
      });
    }

    const enroll = await Enrollment.create({ userId, programId });

    res.status(201).json({
      success: true,
      data: enroll,
    });

  } catch (err) {
    res.status(500).json({ success: false });
  }
});

/* 🔥 GET ENROLLMENTS (VERY IMPORTANT) */
router.get("/", async (req, res) => {
  try {
    const enrollments = await Enrollment.find();
    res.json({
      success: true,
      data: enrollments
    });
  } catch (err) {
    res.status(500).json({ success: false });
  }
});

module.exports = router;