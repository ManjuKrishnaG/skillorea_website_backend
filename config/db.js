
const mongoose = require("mongoose");
require("dotenv").config(); // Ensure environment variables are loaded

const MONGO_URI = process.env.MONGO_URI;

if (!MONGO_URI) {
  console.error("❌ MONGO_URI is not defined in .env file");
  process.exit(1);
}

// Set Mongoose options to avoid deprecation warnings
mongoose.set("strictQuery", false);

const connectDB = async () => {
  try {
    console.log("🔄 Connecting to MongoDB Atlas...");

    const conn = await mongoose.connect(MONGO_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });

    console.log(`✅ MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    console.error(`❌ MongoDB Connection Failed: ${error.message}`);
    process.exit(1);
  }
};

module.exports = connectDB;

