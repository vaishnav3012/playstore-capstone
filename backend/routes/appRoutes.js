const express = require("express");
const router = express.Router();
const jwt = require("jsonwebtoken");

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

// SEARCH BY NAME
router.get("/search", async (req, res) => {
const apps = await App.find({
name: { $regex: req.query.name, $options: "i" },
visible: true
});
res.json(apps);
});

// FILTER BY RATING
router.get("/filter", async (req, res) => {
const apps = await App.find({
rating: { $gte: req.query.rating },
visible: true
});
res.json(apps);
});

// CATEGORY
router.get("/category/:genre", async (req, res) => {
const apps = await App.find({
genre: req.params.genre,
visible: true
});
res.json(apps);
});

// OWNER APPS
router.get("/owner", async (req, res) => {
const token = req.headers.authorization;
const decoded = jwt.verify(token, "secret");
const apps = await App.find({ ownerId: decoded.id });
res.json(apps);
});

// GET ALL APPS
router.get("/", async (req, res) => {
const apps = await App.find({ visible: true });
res.json(apps);
});

// GET SINGLE APP
router.get("/:id", async (req, res) => {
const app = await App.findById(req.params.id);
res.json(app);
});

// UPDATE APP
router.put("/:id", async (req, res) => {
const app = await App.findByIdAndUpdate(req.params.id, req.body, { new: true });
res.json(app);
});

// DELETE APP
router.delete("/:id", async (req, res) => {
await App.findByIdAndDelete(req.params.id);
res.send("Deleted");
});

// TOGGLE VISIBILITY
router.put("/toggle/:id", async (req, res) => {
const app = await App.findById(req.params.id);
app.visible = !app.visible;
await app.save();
res.send("Visibility updated");
});

// DOWNLOAD APP
router.put("/download/:id", async (req, res) => {
const app = await App.findById(req.params.id);
app.downloads += 1;
await app.save();
console.log("Owner notified: App downloaded");
res.send("Download counted");
});

// INCREMENT DOWNLOAD
router.put("/download/:id", async (req, res) => {
  try {
    const app = await App.findById(req.params.id);

    app.downloads = app.downloads + 1;

    await app.save();

    res.json(app);
  } catch (err) {
    res.status(500).send(err.message);
  }
});

module.exports = router;
