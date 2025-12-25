const mongoose = require("mongoose");

const oncallEnquirySchema = new mongoose.Schema({
  name: String,
  email: String,
  phone: String,
  message: String,
  submittedAt: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model("OncallEnquiry", oncallEnquirySchema);
