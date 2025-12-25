const Enquiry = require("../models/Enquiry");
const nodemailer = require("nodemailer");
const emailTemplate = require("../utils/emailTemplate");
const asyncHandler = require("express-async-handler");

const submitEnquiry = async (req, res) => {
  try {
    console.log("Received Enquiry:", req.body);
    const { name, email, mobile, message } = req.body;

    const nameRegex = /^[A-Za-z\s\-']+$/;
    const emailRegex = /^[^\s@]+@[^\s@]+\.(com|in|net|org|co\.in|edu|gov|info|biz|io)$/;
    const phoneRegex = /^[0-9]{10,15}$/;

    // if (!name || !email || !mobile || !message) {
    //   return res.status(400).json({ success: false, error: "All fields are required" });
    // }

    if (!name || !email || !mobile) {
      return res.status(400).json({ success: false, error: "Name, Email, and Mobile are required" });
    }


    // if (!nameRegex.test(name)) {
    //   return res.status(400).json({ success: false, message: "Name must contain only alphabets and spaces." });
    // }
    if (!name || name.trim().length < 2) {
      return res.status(400).json({ success: false, message: "Name must be at least 2 characters long." });
    }

    if (!nameRegex.test(name.trim())) {
      return res.status(400).json({ success: false, message: "Name must contain only alphabets and spaces." });
    }

    if (!emailRegex.test(email)) {
      return res.status(400).json({ success: false, message: "Invalid email format." });
    }

    if (!phoneRegex.test(mobile)) {
      return res.status(400).json({ success: false, message: "Phone number must be 10-15 digits long." });
    }

    // if (message.trim().length < 10) {
    //   return res.status(400).json({ success: false, message: "Message must be at least 10 characters." });
    // }

    if (message && message.trim().length > 0 && message.trim().length < 1) {
      return res.status(400).json({ success: false, message: "Message must be at least 1 characters." });
    }


    // ✅ Save to DB
    const newEnquiry = new Enquiry({ name, email, mobile, message });
    await newEnquiry.save();
    console.log("✅ Enquiry saved to DB");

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
      subject: "New Enquiry Received",
      // text: `Enquiry from ${name}\nEmail: ${email}\nPhone: ${mobile}\nMessage: ${message}`,
      html: emailTemplate(name, true, { email, phone: mobile, message }),
    };

    const userMailOptions = {
      from: process.env.EMAIL_USER,
      to: email,
      subject: "We Received Your Enquiry!",
      html: emailTemplate(name),
    };

    await transporter.sendMail(adminMailOptions);
    console.log("✅ Email sent to admin");

    await transporter.sendMail(userMailOptions);
    console.log("✅ Confirmation email sent to user");

    res.status(200).json({ success: true, message: "Enquiry submitted successfully." });
  } catch (error) {
    console.error("❌ Error in submitEnquiry:", error);
    res.status(500).json({ success: false, message: "Server error. Please try again." });
  }
};



const getAllEnquiries = async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 2;
    const skip = (page - 1) * limit;

    const total = await Enquiry.countDocuments();
    const enquiries = await Enquiry.find()
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit);

    const formatted = enquiries.map(e => ({
      ...e._doc,
      shortMessage: e.message.split(" ").slice(0, 4).join(" ") + "...",
      fullMessage: e.message,
    }));

    res.status(200).json({
      success: true,
      enquiries: formatted,
      page,
      totalPages: Math.ceil(total / limit),
      totalEnquiries: total,
    });
  } catch (error) {
    console.error("Error fetching enquiries:", error);
    res.status(500).json({ success: false, message: "Server error" });
  }
};


const deleteEnquiry = asyncHandler(async (req, res) => {
  const enquiry = await Enquiry.findById(req.params.id);

  if (!enquiry) {
    res.status(404);
    throw new Error('Enquiry not found');
  }

  await enquiry.deleteOne();
  res.json({ success: true, message: 'Enquiry removed' });
});





const getEnquiryById = asyncHandler(async (req, res) => {
  const enquiry = await Enquiry.findById(req.params.id);

  if (!enquiry) {
    res.status(404);
    throw new Error('Enquiry not found');
  }

  res.json({ success: true, enquiry });
});

module.exports = {
  submitEnquiry,
  getAllEnquiries,
  deleteEnquiry,
  getEnquiryById,
};







