const Newsletter = require("../models/Newsletter");
const nodemailer = require("nodemailer");
const newsletterEmailTemplate = require("../utils/newsletterEmailTemplate");

// ✅ Setup transporter (use your SMTP / Gmail / Brevo / etc.)
const transporter = nodemailer.createTransport({
  service: "gmail", // or "smtp"
  auth: {
    user: process.env.EMAIL_USER, // your email
    pass: process.env.EMAIL_PASS, // your app password
  },
});

// Subscribe
exports.subscribeNewsletter = async (req, res) => {
  try {
    const { email } = req.body;

    if (!email || !/\S+@\S+\.\S+/.test(email)) {
      return res.status(400).json({ success: false, message: "Invalid email" });
    }

    const existing = await Newsletter.findOne({ email });
    if (existing) {
      return res.status(409).json({ success: false, message: "Already subscribed" });
    }

    // Save email in DB
    await Newsletter.create({ email });

    // ✅ Send email to Admin
    await transporter.sendMail({
      from: `"Skillorea Newsletter" <${process.env.EMAIL_USER}>`,
      to: process.env.ADMIN_EMAIL, // your admin email
      subject: "📩 New Newsletter Subscription",
      html: newsletterEmailTemplate(email, true),
    });

    // ✅ Send welcome email to User
    await transporter.sendMail({
      from: `"Skillorea Team" <${process.env.EMAIL_USER}>`,
      to: email,
      subject: "🎉 Welcome to Skillorea Newsletter",
      html: newsletterEmailTemplate(email, false),
    });

    res.status(201).json({ success: true, message: "Subscribed successfully & emails sent!" });
  } catch (error) {
    res.status(500).json({ success: false, message: "Server error", error: error.message });
  }
};

// Get all subscribers
exports.getSubscribers = async (req, res) => {
  try {
    const subscribers = await Newsletter.find().sort({ createdAt: -1 });
    res.json({ success: true, data: subscribers });
  } catch (error) {
    res.status(500).json({ success: false, message: "Server error", error: error.message });
  }
};

// Delete subscriber
exports.deleteSubscriber = async (req, res) => {
  try {
    const { id } = req.params;
    await Newsletter.findByIdAndDelete(id);
    res.json({ success: true, message: "Subscriber deleted successfully" });
  } catch (error) {
    res.status(500).json({ success: false, message: "Server error", error: error.message });
  }
};
