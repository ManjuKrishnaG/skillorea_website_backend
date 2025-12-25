const mongoose = require("mongoose");

const WellnessEnquirySchema = new mongoose.Schema(
  {
    name: String,
    email: String,
    mobile: String,
    message: String,
  },
  { timestamps: true }
);

module.exports = mongoose.model("WellnessEnquiry", WellnessEnquirySchema);