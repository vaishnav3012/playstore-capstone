const express = require("express");
const router = express.Router();

const App = require("../models/app");

// CREATE APP
router.post("/", async (req, res) => {
  try {
    const app = await App.create(req.body);
    res.json(app);
  } catch (err) {
    res.status(500).send(err.message);
  }
});

// GET ALL APPS
router.get("/", async (req, res) => {
  const apps = await App.find();
  res.json(apps);
});

// ✅ GET SINGLE APP (ADD THIS)
router.get("/:id", async (req, res) => {
  try {
    const app = await App.findById(req.params.id);

    if (!app) {
      return res.status(404).json({ message: "App not found" });
    }

    res.json(app);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// 🔍 SEARCH BY NAME
router.get("/search", async (req, res) => {
  const apps = await App.find({
    name: { $regex: req.query.name, $options: "i" }
  });
  res.json(apps);
});

// ⭐ FILTER BY RATING
router.get("/filter", async (req, res) => {
  const apps = await App.find({
    rating: { $gte: req.query.rating }
  });
  res.json(apps);
});

// 📂 CATEGORY
router.get("/category/:genre", async (req, res) => {
  const apps = await App.find({ genre: req.params.genre });
  res.json(apps);
});

// UPDATE
router.put("/:id", async (req, res) => {
  const app = await App.findByIdAndUpdate(req.params.id, req.body, { new: true });
  res.json(app);
});

// DELETE
router.delete("/:id", async (req, res) => {
  await App.findByIdAndDelete(req.params.id);
  res.send("Deleted");
});

module.exports = router;