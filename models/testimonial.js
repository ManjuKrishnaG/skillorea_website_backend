const mongoose = require("mongoose");

const testimonialSchema = new mongoose.Schema({
  fullName: { type: String, required: true },
  review: { type: String, required: true, minlength: 10,maxlength: 300 },
  image: { type: String, required: true }, // Store image URL or filename
},{ timestamps: true });

module.exports = mongoose.model("Testimonial", testimonialSchema);
