const Admin = require("../models/Admin");
const bcrypt = require("bcryptjs"); 
const jwt = require("jsonwebtoken");

const loginAdmin = async (req, res) => {
  try {
    const { userId, password } = req.body;
    
    // Check if admin exists
    const admin = await Admin.findOne({ userId });
    if (!admin) {
      return res.status(401).json({ success: false, message: "Invalid User ID or Password" });
    }

    // Compare passwords
    const isMatch = await bcrypt.compare(password, admin.password);
    if (!isMatch) {
      return res.status(401).json({ success: false, message: "Invalid User ID or Password" });
    }

    // Generate JWT token
    const token = jwt.sign({ id: admin._id }, process.env.JWT_SECRET, { expiresIn: "1h" });

    res.status(200).json({ success: true, message: "Login Successful", token });
  } catch (error) {
    console.error("❌ Error in loginAdmin:", error.message);
    res.status(500).json({ success: false, message: "Server error" });
  }
};

module.exports = { loginAdmin };
