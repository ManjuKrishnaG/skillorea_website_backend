const express = require("express");
const { submitEnquiry, getAllEnquiries, deleteEnquiry, getEnquiryById } = require("../controllers/enquiryController");


const router = express.Router();

router.post("/enquiry", submitEnquiry);
// router.get("/enquiries", getAllEnquiries);
router.get('/', getAllEnquiries); 

router.delete("/:id", deleteEnquiry);

router.get('/enquiries/:id', getEnquiryById);


router.get("/enquiry-count", async (req, res) => {
  try {
    const Enquiry = require("../models/Enquiry");
    const count = await Enquiry.countDocuments();
    res.status(200).json({ count });
  } catch (error) {
    console.error("Error getting enquiry count:", error);
    res.status(500).json({ error: "Server error" });
  }
});

module.exports = router;
