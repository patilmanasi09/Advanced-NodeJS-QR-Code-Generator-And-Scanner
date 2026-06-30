const express = require("express");

const {
  generateQR,
  listQRCodes,
  scanQRCode,
  deleteQRCode,
  downloadQRCode,
} = require("../controllers/qrController");

const router = express.Router();

// Generate QR Code
router.post("/generate", generateQR);

// List All QR Codes
router.get("/list", listQRCodes);

// Scan QR Code
router.post("/scan", scanQRCode);

// Delete QR Code
router.delete("/:filename", deleteQRCode);

// Download QR Code
router.get("/download/:filename", downloadQRCode);

module.exports = router;