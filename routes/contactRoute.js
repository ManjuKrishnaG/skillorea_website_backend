const express = require("express");
const { submitContactForm, getAllContacts, deleteContact } = require("../controllers/contactController"); // Ensure correct path

const router = express.Router();

router.post("/contact", submitContactForm); // <-- Function should not be undefined
router.get("/contacts", getAllContacts);
router.delete("/contact/:id", deleteContact);

router.get("/count", async (req, res) => {
  try {
    const User = require("../models/Contact"); // Adjust the model name if needed

    console.log("Fetching total users count...");
    const count = await User.countDocuments();
    console.log("Total users in DB:", count);

    res.status(200).json({ count });
  } catch (error) {
    console.error("Error fetching users count:", error);
    res.status(500).json({ error: "Server error" });
  }
});


module.exports = router;
