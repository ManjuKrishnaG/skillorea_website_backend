const express = require("express");
const multer = require("multer");
const {
  addTestimonial,
  getTestimonials,
  getTestimonialById,
  updateTestimonial,
  deleteTestimonial,
} = require("../controllers/testimonialController");

const router = express.Router();

// Set up multer for image upload
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads/"); // Store images in 'uploads' folder
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + "-" + file.originalname);
  },
});
const upload = multer({ storage });

// Routes
router.post("/add", upload.single("image"), addTestimonial); // Add Testimonial
router.get("/", getTestimonials); // Fetch All

router.get("/count", async (req, res) => {
  try {
    const Review = require("../models/testimonial"); // Adjust the model name if needed

    console.log("Fetching total reviews count...");
    const count = await Review.countDocuments();
    console.log("Total reviews in DB:", count);

    res.status(200).json({ count });
  } catch (error) {
    console.error("Error fetching reviews count:", error);
    res.status(500).json({ error: "Server error" });
  }
});


router.get("/:id", getTestimonialById); // Fetch Single
router.put("/:id", upload.single("image"), updateTestimonial); // Update
router.delete("/:id", deleteTestimonial); // Delete

module.exports = router;
