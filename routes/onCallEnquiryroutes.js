// const express = require("express");
// const router = express.Router();
// const { handleOncallEnquiry } = require("../controllers/onCallEnquiryController");

// router.post("/oncall-enquiry", handleOncallEnquiry);

// module.exports = router;


const express = require("express");
const router = express.Router();
const {
  handleOncallEnquiry,
  getAllOncallEnquiries, 
  deleteOncallEnquiry,
} = require("../controllers/onCallEnquiryController");

// POST route for form submission
router.post("/oncall-enquiry", handleOncallEnquiry);

// ✅ NEW: GET route for listing enquiries
router.get("/", getAllOncallEnquiries);


router.delete("/:id", deleteOncallEnquiry);

module.exports = router;
