const mongoose = require("mongoose");

const blogSchema = new mongoose.Schema({
  title: { type: String, required: true },
  author: { type: String, required: false, default: "Admin" },
  content: { type: String, required: true },
  fullContent: { type: String, required: true },
  date: { type: Date, required: true },
  image: { type: String },
  detailsImage: { type: String },
  status: { type: Number, default: 1 } // 1 = Active, 2 = Inactive, 3 = Deleted
});

const Blog = mongoose.model("Blog", blogSchema);
module.exports = Blog;
