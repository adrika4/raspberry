
const express = require("express");

const app = express();

// Middleware: allows Express to understand incoming JSON data
app.use(express.json());

// Basic health-check route
app.get("/api/v1/health", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Raspberry API is running!",
    timestamp: new Date().toISOString()
  });
});

// Handle unknown routes
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: "Route not found"
  });
});

module.exports = app;
