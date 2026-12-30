// Express requires all 4 parameters to recognize this as error-handling middleware
const errorHandler = (err, req, res, next) => {
  const statusCode = err.statusCode || 500;
  const isProduction = process.env.NODE_ENV === "production";

  res.status(statusCode).json({
    success: false,
    message: err.message || "Internal server error",
    ...(isProduction ? {} : { stack: err.stack }),
  });
};

module.exports = errorHandler;