const express = require("express");
const { loginAdmin } = require("../controllers/adminController");

const router = express.Router();

const protect = require("../middleware/authMiddleware"); // Import middleware

router.get("/dashboard", protect, (req, res) => {
  res.json({ success: true, message: "Welcome to the Admin Dashboard!" });
});

router.post("/login", loginAdmin);

module.exports = router;
