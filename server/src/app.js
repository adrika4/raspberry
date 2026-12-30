const express = require("express");
const notFound = require("./middleware/notFound");
const errorHandler = require("./middleware/errorHandler");

const app = express();

// Middleware: allows Express to understand incoming JSON data
app.use(express.json());

// Basic health-check route
app.get("/api/v1/health", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Raspberry API is running!",
    timestamp: new Date().toISOString(),
  });
});

// Middleware order matters: these MUST stay after all routes
app.use(notFound);
app.use(errorHandler);

module.exports = app;