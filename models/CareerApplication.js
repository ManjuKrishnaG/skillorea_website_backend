const mongoose = require("mongoose");

const careerApplicationSchema = new mongoose.Schema({
  firstName: { type: String, required: true },
  lastName: { type: String, required: true },
  email: { type: String, required: true },
  phone: { type: String, required: true },
  jobTitle: { type: String, required: true }, // Job applied for
  experience: { type: String, required: true },
  message: { type: String },
  resume: { type: String, required: true }, // Resume file path
  appliedAt: { type: Date, default: Date.now },
});

module.exports = mongoose.model("CareerApplication", careerApplicationSchema);
