const express = require("express");
const router = express.Router();
const Program = require("../models/Program");
const { validateProgram } = require("../middleware/programValidator");


router.post("/", validateProgram, async (req, res, next) => {
  try {
    const program = await Program.create(req.body);
    res.status(201).json({ success: true, data: program });
  } catch (err) {
    next(err);
  }
});


router.get("/", async (req, res, next) => {
  try {
    const programs = await Program.find();
    res.json({ success: true, data: programs });
  } catch (err) {
    next(err);
  }
});

module.exports = router;