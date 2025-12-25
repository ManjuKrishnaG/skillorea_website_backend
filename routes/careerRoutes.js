
const express = require('express');
const multer = require("multer");
const path = require("path");
const fs = require("fs");
const {
  addJobVacancy,
  getAllJobVacancies,
  deleteCareer,
  getJobById,
  applyForJob,
  getAllJobApplications,
  deleteJobApplication,
  updateJobVacancy
} = require('../controllers/careerController');

const router = express.Router();

// ✅ Middleware to parse JSON and URL-encoded data
router.use(express.json());
router.use(express.urlencoded({ extended: true }));

// ✅ Define the upload directory path
const uploadDir = path.join(__dirname, "../uploads/resumes");

// ✅ Check if the directory exists, if not, create it
if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir, { recursive: true });
  console.log("✅ Created 'uploads/resumes' directory.");
}

// ✅ Multer storage for resume uploads
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, uploadDir); // Save resumes in 'uploads/resumes'
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + path.extname(file.originalname)); // Unique filename
  },
});

const upload = multer({ storage });

// ✅ Log all incoming requests for debugging
router.use((req, res, next) => {
  console.log(`[${new Date().toISOString()}] ${req.method} ${req.url}`);
  console.log("Request Body:", req.body);
  next();
});

// ✅ Route to add a new job vacancy
// router.post('/add', upload.single(), addJobVacancy);
router.post('/add', addJobVacancy);


// ✅ Route to get all job vacancies
router.get('/all', getAllJobVacancies);



// ✅ Route to delete a job vacancy
router.delete("/:id", deleteCareer);

// ✅ Job Application Route (for "Apply Now" form with resume upload)
router.post("/apply", upload.single("resume"), applyForJob);


// ✅ Fetch all job applications
// router.get("/job-applications", async (req, res) => {
//   try {
//     const applications = await CareerApplication.find(); // Fetch from DB
//     res.json({ success: true, applications });
//   } catch (error) {
//     console.error("Error fetching applications:", error);
//     res.status(500).json({ success: false, message: "Server error" });
//   }
// });

// ✅ Fetch all job applications
router.get("/job-applications", getAllJobApplications);


// router.delete("/careers/job-applications/:id", deleteJobApplication);
router.delete("/job-applications/:id", deleteJobApplication);


// ✅ Fetch a single job by ID (keep this at the bottom)
router.get("/:id", getJobById);

//to edit careers
router.put("/:id", updateJobVacancy);








// ✅ Error Handling Middleware
router.use((err, req, res, next) => {
  console.error("Server Error:", err);
  res.status(500).json({ success: false, message: "Internal Server Error", error: err.message });
});



module.exports = router;
