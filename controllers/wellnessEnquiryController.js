
const WellnessEnquiry = require("../models/WellnessEnquiry");
const nodemailer = require("nodemailer");
const emailTemplate = require("../utils/emailTemplate");

exports.getWellnessEnquiries = async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const skip = (page - 1) * limit;

    const totalCount = await WellnessEnquiry.countDocuments();
    const enquiries = await WellnessEnquiry.find().skip(skip).limit(limit).sort({ createdAt: -1 });

    res.json({ success: true, enquiries, totalCount });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

exports.deleteWellnessEnquiry = async (req, res) => {
  try {
    await WellnessEnquiry.findByIdAndDelete(req.params.id);
    res.json({ success: true, message: "Deleted successfully" });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// exports.createWellnessEnquiry = async (req, res) => {
//   try {
//     const { name, email, mobile, message } = req.body;

//     const newEnquiry = new WellnessEnquiry({
//       name,
//       email,
//       mobile,
//       message,
//     });

//     await newEnquiry.save();

//     res.status(201).json({ success: true, message: "Enquiry submitted successfully" });
//   } catch (err) {
//     res.status(500).json({ success: false, message: err.message });
//   }
// };

exports.createWellnessEnquiry = async (req, res) => {
  try {
    const { name, email, mobile, message } = req.body;

    // Validation
    const nameRegex = /^[A-Za-z\s\-']+$/;
    const emailRegex = /^[^\s@]+@[^\s@]+\.(com|in|net|org|co\.in|edu|gov|info|biz|io)$/;
    const phoneRegex = /^[0-9]{10,15}$/;

    // if (!name || !email || !mobile || !message) {
    //   return res.status(400).json({ success: false, error: "All fields are required" });
    // }

    if (!name || !email || !mobile) {
      return res.status(400).json({ success: false, error: "Name, Email, and Mobile are required" });
    }


    if (!nameRegex.test(name)) {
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

    // Save to DB
    const newEnquiry = new WellnessEnquiry({ name, email, mobile, message });
    await newEnquiry.save();
    console.log("✅ Wellness enquiry saved to DB");

    // Send emails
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
      subject: "New Wellness Enquiry Received",
      // text: `Wellness Enquiry from ${name}\nEmail: ${email}\nPhone: ${mobile}\nMessage: ${message}`,
      html: emailTemplate(name, true, { email, phone: mobile, message }),
    };

    const userMailOptions = {
      from: process.env.EMAIL_USER,
      to: email,
      subject: "We Received Your Wellness Enquiry!",
      html: emailTemplate(name),
    };

    await transporter.sendMail(adminMailOptions);
    console.log("✅ Email sent to admin");

    await transporter.sendMail(userMailOptions);
    console.log("✅ Confirmation email sent to user");

    res.status(201).json({ success: true, message: "Enquiry submitted and emails sent successfully" });
  } catch (err) {
    console.error("❌ Error in Wellness Enquiry:", err);
    res.status(500).json({ success: false, message: "Server error. Please try again." });
  }
};

