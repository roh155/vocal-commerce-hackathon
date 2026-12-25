const express = require('express');
const router = express.Router();
const User = require('../models/User'); // Model import ho gaya

// --- 1. REGISTRATION ROUTE (Yeh missing tha) ---
router.post('/register', async (req, res) => {
  const { name, email, password, role } = req.body;

  try {
    const userExists = await User.findOne({ email });

    if (userExists) {
      return res.status(400).json({ message: "Bhai, ye email pehle se register hai!" });
    }

    const user = await User.create({
      name,
      email,
      password,
      role: role || 'buyer'
    });

    if (user) {
      res.status(201).json({
        _id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        token: "DUMMY_TOKEN"
      });
    }
  } catch (error) {
    res.status(500).json({ message: "Server Error", error: error.message });
  }
});

// --- 2. LOGIN ROUTE ---
router.post('/login', async (req, res) => {
  const { email, password } = req.body;

  try {
    const user = await User.findOne({ email });

    if (user && (await user.matchPassword(password))) {
      res.json({
        _id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        token: "DUMMY_TOKEN"
      });
    } else {
      res.status(401).json({ message: "Invalid Credentials" });
    }
  } catch (error) {
    res.status(500).json({ message: "Server Error", error: error.message });
  }
});

// --- YEH LINE SABSE ZAROORI HAI ---
module.exports = router;