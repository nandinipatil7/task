require("dotenv").config();
const express = require("express");
const cors = require("cors");
const connectDB = require("../config/database.js");

// Import routes
const authRoutes = require("../routes/authRoutes.js");
const fileRoutes = require("../routes/fileRoutes.js");

// Initialize express app
const app = express();

// Connect to MongoDB
connectDB();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// API Routes
app.use("/api/auth", authRoutes);
app.use("/api/files", fileRoutes);

// Health check route
app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "StudyGeni Backend is running ✅",
  });
});

// 404 route handler
app.use("*", (req, res) => {
  res.status(404).json({
    success: false,
    message: "Route not found",
  });
});

// Global error handler
app.use((err, req, res, next) => {
  console.error("❌ Error:", err.message);

  res.status(500).json({
    success: false,
    message: "Internal Server Error",
    error: err.message,
  });
});

// ✅ Start server locally (but NOT on Vercel)
if (require.main === module) {
  const PORT = process.env.PORT || 3000;
  app.listen(PORT, () => console.log(`🚀 Server running locally on port ${PORT}`));
}

// ✅ Export app for Vercel
module.exports = app;
