const jwt = require("jsonwebtoken");
const User = require("../models/User");

const userLogin = async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });

    if (!user) return res.status(400).json({ message: "User not found" });

    if (user.password !== password)
      return res.status(400).json({ message: "Invalid password" });

    // 🔑 Generate JWT token
    const token = jwt.sign(
      { id: user.id, email: user.email, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: "7d" }
    );

    // ✅ Send response
    res.status(200).json({
      message: "Login successful",
        token: token,
        role: user.role,     // ⭐ add this
        id: user._id         
    });
  } catch (error) {
    res.status(500).json({ message: "Server error", error });
  }
};

module.exports = { userLogin };
