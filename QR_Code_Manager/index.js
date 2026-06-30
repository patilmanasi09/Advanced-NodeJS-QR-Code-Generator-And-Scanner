const express = require("express");
const path = require("path");

const qrRoutes = require("./routes/qrRoutes");
const errorHandler = require("./middleware/errorHandler");

const app = express();

app.use(express.json());

// Serve uploads folder
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

// QR Routes
app.use("/api/qr", qrRoutes);

// Error Handling Middleware
app.use(errorHandler);

module.exports = app;