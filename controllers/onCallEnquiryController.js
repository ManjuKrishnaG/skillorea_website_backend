
const OncallEnquiry = require("../models/onCallEnquiry");
const nodemailer = require("nodemailer");
const emailTemplate = require("../utils/emailTemplate");
const asyncHandler = require("express-async-handler");

const handleOncallEnquiry = asyncHandler(async (req, res) => {
  console.log("Received OnCall Enquiry:", req.body);
  const { name, email, phone, message } = req.body;

  const nameRegex = /^[A-Za-z\s\-']+$/;
  const emailRegex = /^[^\s@]+@[^\s@]+\.(com|in|net|org|co\.in|edu|gov|info|biz|io)$/;
  const phoneRegex = /^[0-9]{10,15}$/;

  // if (!name || !email || !phone || !message) {
  //   return res.status(400).json({ success: false, error: "All fields are required" });
  // }

  if (!name || !email || !phone) {
    return res.status(400).json({ success: false, error: "Name, Email, and Phone are required" });
  }
  

  if (!nameRegex.test(name)) {
    return res.status(400).json({ success: false, message: "Name must contain only alphabets and spaces." });
  }

  if (!emailRegex.test(email)) {
    return res.status(400).json({ success: false, message: "Invalid email format." });
  }

  if (!phoneRegex.test(phone)) {
    return res.status(400).json({ success: false, message: "Phone number must be 10-15 digits long." });
  }

  // if (message.trim().length < 10) {
  //   return res.status(400).json({ success: false, message: "Message must be at least 10 characters." });
  // }

  // ✅ Save to DB
  const newEnquiry = new OncallEnquiry({ name, email, phone, message });
  await newEnquiry.save();
  console.log("✅ OnCall Enquiry saved to DB");

  // ✅ Send Emails
  const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS,
    },
  });

  const adminMailOptions = {
    from: process.env.EMAIL_USER,
    to: process.env.ADMIN_EMAIL,
    subject: "New OnCall Enquiry Received",
    // text: `Enquiry from ${name}\nEmail: ${email}\nPhone: ${phone}\nMessage: ${message}`,
    html: emailTemplate(name, true, { email, phone: phone, message }),
  };

  const userMailOptions = {
    from: process.env.EMAIL_USER,
    to: email,
    subject: "We Received Your OnCall Enquiry!",
    html: emailTemplate(name),
  };

  await transporter.sendMail(adminMailOptions);
  console.log("✅ Email sent to admin");

  await transporter.sendMail(userMailOptions);
  console.log("✅ Confirmation email sent to user");

  res.status(200).json({ success: true, message: "OnCall Enquiry submitted successfully." });
});


const getAllOncallEnquiries = asyncHandler(async (req, res) => {
  const page = parseInt(req.query.page) || 1;
  const limit = parseInt(req.query.limit) || 10;

  const skip = (page - 1) * limit;

  const [enquiries, total] = await Promise.all([
    OncallEnquiry.find().sort({ submittedAt: -1 }).skip(skip).limit(limit),
    OncallEnquiry.countDocuments(),
  ]);

  res.status(200).json({
    success: true,
    total,
    page,
    pages: Math.ceil(total / limit),
    data: enquiries,
  });
});






const deleteOncallEnquiry = asyncHandler(async (req, res) => {
  const enquiry = await OncallEnquiry.findByIdAndDelete(req.params.id);

  if (!enquiry) {
    return res.status(404).json({ success: false, message: "Enquiry not found" });
  }

  res.status(200).json({ success: true, message: "Enquiry deleted successfully" });
});



module.exports = { handleOncallEnquiry, getAllOncallEnquiries, deleteOncallEnquiry };