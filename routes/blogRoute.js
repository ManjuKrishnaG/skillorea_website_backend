const express = require("express");
const router = express.Router();
const multer = require("multer");
const { addBlog, getBlogs, getBlogById, updateBlog, deleteBlog } = require("../controllers/blogController");

const upload = multer({ dest: "uploads/" });

// Route to add a blog
// router.post("/addblog", upload.single("image"), addBlog);

router.post(
  "/addblog",
  upload.fields([
    { name: "image", maxCount: 1 },
    { name: "detailsImage", maxCount: 1 },
  ]),
  addBlog
);

// Route to get all blogs
router.get("/all", getBlogs);



// Route to update a blog by ID
// router.put("/:id", upload.single("image"), updateBlog);
router.put(
  "/:id",
  upload.fields([
    { name: "image", maxCount: 1 },
    { name: "detailsImage", maxCount: 1 },
  ]),
  updateBlog
);

router.delete("/:id", deleteBlog);

// Route to get the total number of blogs
router.get("/count", async (req, res) => {
  try {
    const Blog = require("../models/blogModel");

    console.log("Fetching total blogs count...");
    const count = await Blog.countDocuments();
    console.log("Total blogs in DB:", count);

    res.status(200).json({ count });  // ✅ Ensure proper response format
  } catch (error) {
    console.error("Error fetching blog count:", error);
    res.status(500).json({ error: "Server error" });
  }
});




// Route to get a single blog by ID
router.get("/:id", getBlogById);


module.exports = router;
