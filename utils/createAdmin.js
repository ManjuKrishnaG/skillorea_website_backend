require("dotenv").config({ path: __dirname + "/../env/.env" });
const bcrypt = require("bcryptjs");
const mongoose = require("mongoose");
const Admin = require("../models/Admin");
const connectDB = require("../config/db");

const createAdmin = async () => {
  try {
    await connectDB();
    console.log("✅ Connected to MongoDB");

    const oldUsername = "studysmart"; // Old admin username to be deleted
    const newUsername = "admin";
    const newPassword = "skillorea@123";

    // Delete old admin if it exists
    const deletedAdmin = await Admin.findOneAndDelete({ userId: oldUsername });
    if (deletedAdmin) {
      console.log(`🗑️ Deleted old admin (${oldUsername})`);
    }

    // Check if the new admin already exists
    const existingAdmin = await Admin.findOne({ userId: newUsername });

    if (existingAdmin) {
      console.log("⚠️ Admin already exists. Updating password...");
      existingAdmin.password = await bcrypt.hash(newPassword, 10);
      await existingAdmin.save();
      console.log("✅ Admin password updated successfully");
    } else {
      console.log("🆕 Creating new admin...");
      const hashedPassword = await bcrypt.hash(newPassword, 10);
      const admin = new Admin({ userId: newUsername, password: hashedPassword });
      await admin.save();
      console.log("✅ New admin created successfully");
    }
  } catch (error) {
    console.error("❌ Error creating/updating admin:", error);
  } finally {
    // Close database connection gracefully
    await mongoose.connection.close();
    console.log("🔌 MongoDB connection closed.");
    process.exit(0);

  }
};

// Run the script
createAdmin();
