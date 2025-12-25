const Contact = require("../models/Contact");
const nodemailer = require("nodemailer");
const emailTemplate = require("../utils/emailTemplate");

const submitContactForm = async (req, res) => {
  try {
    console.log("Received Data:", req.body);
    const { firstName, lastName, email, phone, message } = req.body;

    // Regular expressions for validation
    const nameRegex = /^[A-Za-z]+$/;
    // const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const emailRegex = /^[^\s@]+@[^\s@]+\.(com|in|net|org|co\.in|edu|gov|info|biz|io)$/;
    const phoneRegex = /^[0-9]{10,15}$/;
    const messageRegex = /^[A-Za-z\s]+$/;

    // if (!firstName || !lastName || !email || !phone || !message) {
    //   return res.status(400).json({ success: false, message: "All fields are required" });
    // }
    if (!firstName || !lastName || !email || !phone) {
      return res.status(400).json({ success: false, message: "First name, last name, email, and phone are required." });
    }


    if (!nameRegex.test(firstName)) {
      return res.status(400).json({ success: false, message: "First name should contain only alphabets." });
    }

    if (!nameRegex.test(lastName)) {
      return res.status(400).json({ success: false, message: "Last name should contain only alphabets." });
    }

    if (!emailRegex.test(email)) {
      return res.status(400).json({ success: false, message: "Invalid email format. Allowed: .com, .in, .net, .org, .co.in, etc." });
    }

    if (!phoneRegex.test(phone)) {
      return res.status(400).json({ success: false, message: "Phone number must contain only numbers (10-15 digits)." });
    }

    // if (message.trim().length < 10) {
    //   return res.status(400).json({ success: false, message: "Message must be at least 10 characters long." });
    // }

    // if (!messageRegex.test(message)) {
    //   return res.status(400).json({
    //     success: false,
    //     message: "Message should contain only alphabets and spaces."
    //   });
    // }

    // Save to MongoDB
    const newContact = new Contact({
      firstName,
      lastName,
      email,
      phone,
      message,
    });

    await newContact.save();
    console.log("✅ Data saved to MongoDB");

    // Send Email to Admin
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
    });

    const adminMailOptions = {
      from: process.env.EMAIL_USER,
      to: process.env.ADMIN_EMAIL, // Admin Email
      subject: "New Contact Form Submission",
      text: `New contact form submission from ${firstName} ${lastName}\nEmail: ${email}\nPhone: ${phone}\nMessage: ${message || "No message provided."}`,
    };

    const userMailOptions = {
      from: process.env.EMAIL_USER,
      to: email, // Customer's Email
      subject: "Thank You for Contacting Us!",
      // text: `Hello ${firstName},\n\nThank you for reaching out! We have received your message and will get back to you shortly.\n\nBest Regards,\nYour Company`,
      html: emailTemplate(firstName),
    };

    await transporter.sendMail(adminMailOptions);
    console.log("✅ Email sent to Admin");

    await transporter.sendMail(userMailOptions);
    console.log("✅ Email sent to Customer");

    res.status(200).json({ success: true, message: "Message sent successfully!" });
  } catch (error) {
    console.error("❌ Error in submitContactForm:", error);
    res.status(500).json({ success: false, message: "Server error. Please try again." });
  }
};


// Fetch all contact messages
const getAllContacts = async (req, res) => {
  try {
    const contacts = await Contact.find().sort({ createdAt: -1 });

    // Send both truncated and full message
    const formattedContacts = contacts.map(contact => ({
      ...contact._doc,
      shortMessage: contact.message.split(" ").slice(0, 4).join(" ") + "...", // Shortened version
      fullMessage: contact.message // Full message
    }));

    res.status(200).json({ success: true, contacts: formattedContacts });
  } catch (error) {
    console.error("Error fetching contacts:", error);
    res.status(500).json({ success: false, message: "Server error" });
  }
};





const deleteContact = async (req, res) => {
  try {
    const { id } = req.params;
    const deletedContact = await Contact.findByIdAndDelete(id);

    if (!deletedContact) {
      return res.status(404).json({ success: false, message: "Contact not found" });
    }

    res.json({ success: true, message: "Contact deleted successfully" });
  } catch (error) {
    console.error("Error deleting contact:", error);
    res.status(500).json({ success: false, message: "Failed to delete contact" });
  }
};

module.exports = { submitContactForm, getAllContacts, deleteContact };
