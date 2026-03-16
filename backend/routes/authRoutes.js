const express = require("express");
const router = express.Router();
const User = require("../models/user");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

// ================= REGISTER =================
router.post("/register", async (req, res) => {
try {
const { email, password, role } = req.body;

// hash password
const hash = await bcrypt.hash(password, 10);

const user = await User.create({
  email,
  password: hash,
  role: role || "user" // default role user
});

res.json({
  message: "User registered successfully",
  user
});


} catch (err) {
res.status(500).json(err.message);
}
});

// ================= LOGIN =================
router.post("/login", async (req, res) => {
try {
const { email, password } = req.body;


const user = await User.findOne({ email });

if (!user) {
  return res.status(400).json("Invalid login");
}

const valid = await bcrypt.compare(password, user.password);

if (!valid) {
  return res.status(400).json("Invalid login");
}

const token = jwt.sign(
  { id: user._id },
  "secret",
  { expiresIn: "1d" }
);

res.json({
  token,
  user: {
    id: user._id,
    email: user.email,
    role: user.role
  }
});


} catch (err) {
res.status(500).json(err.message);
}
});

module.exports = router;
