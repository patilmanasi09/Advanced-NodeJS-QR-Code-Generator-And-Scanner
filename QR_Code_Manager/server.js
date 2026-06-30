const express = require("express");
const path = require("path");

const qrRoutes = require("./routes/qrRoutes");
const errorHandler = require("./middleware/errorHandler");

const app = express();

app.use(express.json());

// Serve QR images
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

// Routes
app.use("/api/qr", qrRoutes);

// Error Handling Middleware
app.use(errorHandler);

const PORT = 5004;

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});