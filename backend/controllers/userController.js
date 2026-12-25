const User = require('../models/User');

// --- LOGIN USER (Yeh ID bhejega) ---
const authUser = async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });

    if (user && (await user.matchPassword(password))) {
      res.json({
        _id: user._id,    // <--- Yeh line hona bahut zaroori hai
        name: user.name,
        email: user.email,
        role: user.role,
        token: "DUMMY_TOKEN" 
      });
    } else {
      res.status(401).json({ message: "Invalid email or password" });
    }
  } catch (error) {
    res.status(500).json({ message: "Login Failed" });
  }
};

// --- REGISTER USER ---
const registerUser = async (req, res) => {
  try {
    const { name, email, password, role } = req.body;
    const userExists = await User.findOne({ email });
    if (userExists) return res.status(400).json({ message: "User already exists" });

    const user = await User.create({ name, email, password, role: role || 'buyer' });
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
    res.status(500).json({ message: "Registration Failed" });
  }
};

module.exports = { registerUser, authUser };