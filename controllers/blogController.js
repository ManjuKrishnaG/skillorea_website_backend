const Blog = require("../models/blogModel");
const sharp = require("sharp");
const fs = require("fs");



const addBlog = async (req, res) => {
  try {
    const { title, content, fullContent, date } = req.body;

    if (!title || !content || !fullContent || !date) {
      return res.status(400).json({ status: 400, message: "Required fields missing" });
    }

    let imagePath = null;
    let detailsImagePath = null;

    if (req.files?.image) {
      const imageFile = req.files.image[0];
      const optimizedImagePath = `uploads/optimized-${Date.now()}-${imageFile.originalname}`;
      await sharp(imageFile.path)
        // .resize(1344, 400)
        .resize(340, 180)
        .toFile(optimizedImagePath);

      fs.unlinkSync(imageFile.path);

      imagePath = optimizedImagePath;
    }

    if (req.files?.detailsImage) {
      const detailsFile = req.files.detailsImage[0];
      const optimizedDetailsPath = `uploads/optimized-${Date.now()}-${detailsFile.originalname}`;
      await sharp(detailsFile.path)

        .resize(1344, 400)
        .toFile(optimizedDetailsPath);

      fs.unlinkSync(detailsFile.path);

      detailsImagePath = optimizedDetailsPath;
    }

    const newBlog = new Blog({
      title,
      content,
      fullContent,
      date,
      image: imagePath,
      detailsImage: detailsImagePath,
    });

    await newBlog.save();

    res.status(201).json({
      status: 201,
      message: "Blog added successfully",
      blog: newBlog,
    });
  } catch (error) {
    res.status(500).json({
      status: 500,
      message: "Error adding blog",
      error: error.message,
    });
  }
};







// const getBlogs = async (req, res) => {
//   try {
//     let { page = 1, limit = 5, search = "" } = req.query;

//     page = parseInt(page);
//     limit = parseInt(limit);


//     const searchFilter = search
//       ? { title: { $regex: search, $options: "i" } }
//       : {};

//     const totalBlogs = await Blog.countDocuments(searchFilter);

//     const blogs = await Blog.find(searchFilter)
//       .skip((page - 1) * limit)
//       .limit(limit);


//     res.status(200).json({
//       status: 200,
//       message: "Blogs fetched successfully",
//       totalBlogs,
//       totalPages: Math.ceil(totalBlogs / limit),
//       currentPage: page,
//       blogs,
//     });

//   } catch (error) {
//     console.error("Error fetching blogs:", error);
//     res.status(500).json({ message: "Error fetching blogs", error: error.message });
//   }
// };




const getBlogs = async (req, res) => {
  try {
    let { page = 1, limit = 10, search = "", date = "" } = req.query;

    page = parseInt(page);
    limit = parseInt(limit);

    // Build search filter
    const searchFilter = {};

    // Title search
    if (search) {
      searchFilter.title = { $regex: search, $options: "i" };
    }

    // Date search
    if (date) {
      // Convert date string to start and end of day for exact date match
      const startDate = new Date(date);
      const endDate = new Date(date);
      endDate.setDate(endDate.getDate() + 1);

      searchFilter.date = {
        $gte: startDate,
        $lt: endDate
      };
    }

    const totalBlogs = await Blog.countDocuments(searchFilter);

    const blogs = await Blog.find(searchFilter)
      .sort({ date: -1 }) // Optional: sort by date descending
      .skip((page - 1) * limit)
      .limit(limit);

    res.status(200).json({
      status: 200,
      message: "Blogs fetched successfully",
      totalBlogs,
      totalPages: Math.ceil(totalBlogs / limit),
      currentPage: page,
      blogs,
    });

  } catch (error) {
    console.error("Error fetching blogs:", error);
    res.status(500).json({ message: "Error fetching blogs", error: error.message });
  }
};







const getBlogById = async (req, res) => {
  try {
    const blog = await Blog.findById(req.params.id);
    if (!blog) {
      return res.status(404).json({ status: 404, message: "Blog not found" });
    }
    res.status(200).json({ status: 200, message: "Blog fetched successfully", blog });
  } catch (error) {
    console.error("Error fetching blog:", error);
    res.status(500).json({ status: 500, message: "Error fetching blog", error: error.message });
  }
};





// const updateBlog = async (req, res) => {
//   try {
//     const { title, author, content, fullContent, date } = req.body;
//     let updateFields = { title, author, content, fullContent, date };

//     if (req.file) {
//       updateFields.image = req.file.path;
//     }

//     const updatedBlog = await Blog.findByIdAndUpdate(req.params.id, updateFields, { new: true });

//     if (!updatedBlog) {
//       return res.status(404).json({ status: 404, message: "Blog not found" });
//     }

//     res.status(200).json({ status: 200, message: "Blog updated successfully", blog: updatedBlog });
//   } catch (error) {
//     console.error("Error updating blog:", error);
//     res.status(500).json({ status: 500, message: "Error updating blog", error: error.message });
//   }
// };


const updateBlog = async (req, res) => {
  try {
    const { title, author, content, fullContent, date } = req.body;
    let updateFields = { title, author, content, fullContent, date };

    if (req.files?.image) {
      updateFields.image = req.files.image[0].path;
    }

    if (req.files?.detailsImage) {
      updateFields.detailsImage = req.files.detailsImage[0].path;
    }

    const updatedBlog = await Blog.findByIdAndUpdate(req.params.id, updateFields, { new: true });

    if (!updatedBlog) {
      return res.status(404).json({ status: 404, message: "Blog not found" });
    }

    res.status(200).json({ status: 200, message: "Blog updated successfully", blog: updatedBlog });
  } catch (error) {
    res.status(500).json({ status: 500, message: "Error updating blog", error: error.message });
  }
};


const deleteBlog = async (req, res) => {
  try {
    const deletedBlog = await Blog.findByIdAndDelete(req.params.id);

    if (!deletedBlog) {
      return res.status(404).json({ message: "Blog not found" });
    }

    res.status(200).json({ message: "Blog deleted successfully" });
  } catch (error) {
    console.error("Error deleting blog:", error);
    res.status(500).json({ message: "Error deleting blog", error: error.message });
  }
};

// ✅ Ensure correct function exports
module.exports = { addBlog, getBlogs, getBlogById, updateBlog, deleteBlog };
