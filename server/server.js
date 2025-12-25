const express = require("express");
require("dotenv").config({ path: __dirname + "/../env/.env" });


const mongoose = require("mongoose");
const cors = require("cors");
const connectDB = require("../config/db");


console.log("Loaded MONGO_URI:", process.env.MONGO_URI); // Debugging log

const app = express();

// Middleware
app.use(express.json());
app.use(cors());
// app.use(cors(corsOptions));
app.use(cors({ origin: "*" })); // Allow all origins

connectDB();

// Routes
app.use("/api", require("../routes/contactRoute"));
app.use("/api/admin", require("../routes/adminRoute"));  // Add Admin Routessss
app.use("/api/blogs", require("../routes/blogRoute")); // Add Blog Routes
// app.use("/api/uploads", express.static("uploads"));
app.use("/uploads", express.static("uploads"));
app.use("/api/testimonials", require("../routes/testimonialRoutes"));
app.use("/api/careers", require("../routes/careerRoutes")); // ✅ Add Career Routes
app.use("/api/enquiries", require("../routes/enquiryRoute"));
app.use("/api/wellness-enquiries", require("../routes/wellnessEnquiryRoutes"));
app.use("/api/oncall-enquiries", require("../routes/onCallEnquiryroutes"));
app.use("/api/categories", require("../routes/categoryRoutes"));
app.use("/api/team-members", require("../routes/teamMemberRoutes"));
app.use("/api/newsletter", require("../routes/newsletterRoutes"));










// Start Server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));

