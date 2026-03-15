const mongoose = require("mongoose");

const appSchema = new mongoose.Schema({
  name: String,
  description: String,
  version: String,
  releaseDate: String,
  rating: Number,
  genre: String,
  ownerId: String,
  visible: { type: Boolean, default: true }
});

module.exports = mongoose.model("App", appSchema);