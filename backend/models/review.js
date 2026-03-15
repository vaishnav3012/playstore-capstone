const mongoose = require("mongoose");

const reviewSchema = new mongoose.Schema({
  userId: String,
  appId: String,
  comment: String,
  rating: Number
});

module.exports = mongoose.model("Review", reviewSchema);