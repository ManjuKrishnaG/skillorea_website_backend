// routes/wellnessEnquiryRoutes.js
const express = require("express");
const router = express.Router();
const {
  getWellnessEnquiries,
  deleteWellnessEnquiry,
  createWellnessEnquiry,
} = require("../controllers/wellnessEnquiryController");

router.get("/", getWellnessEnquiries);
router.delete("/:id", deleteWellnessEnquiry);
router.post("/", createWellnessEnquiry);

module.exports = router;
