const fs = require("fs");
const path = require("path");
const QRCode = require("qrcode");

const scanQR = require("../utils/qrScanner");

const dataFile = path.join(__dirname, "../data/qrData.json");
const uploadDir = path.join(__dirname, "../uploads");

// Generate QR Code
const generateQR = async (req, res, next) => {
  try {
    const { text, filename, expiry } = req.body;

    if (!text || !filename || !expiry) {
      return res.status(400).json({
        success: false,
        message: "text, filename and expiry are required",
      });
    }

    if (!fs.existsSync(uploadDir)) {
      fs.mkdirSync(uploadDir);
    }

    const filePath = path.join(uploadDir, `${filename}.png`);

    await QRCode.toFile(filePath, text);

    let qrData = [];

    if (fs.existsSync(dataFile)) {
      qrData = JSON.parse(fs.readFileSync(dataFile));
    }

    qrData.push({
      text,
      filename: `${filename}.png`,
      expiry,
    });

    fs.writeFileSync(dataFile, JSON.stringify(qrData, null, 2));

    res.status(201).json({
      success: true,
      message: "QR Code Generated Successfully",
    });
  } catch (error) {
    next(error);
  }
};

// List QR Codes
const listQRCodes = (req, res, next) => {
  try {
    if (!fs.existsSync(dataFile)) {
      return res.json([]);
    }

    const qrData = JSON.parse(fs.readFileSync(dataFile));

    const validQR = qrData.filter((item) => {
      return new Date(item.expiry) > new Date();
    });

    res.json(validQR);
  } catch (error) {
    next(error);
  }
};

// Scan QR Code
const scanQRCode = async (req, res, next) => {
  try {
    const { filename } = req.body;

    if (!filename) {
      return res.status(400).json({
        success: false,
        message: "Filename is required",
      });
    }

    const filePath = path.join(uploadDir, filename);

    const result = await scanQR(filePath);

    res.json({
      success: true,
      data: result,
    });
  } catch (error) {
    next(error);
  }
};

// Delete QR Code
const deleteQRCode = (req, res, next) => {
  try {
    const { filename } = req.params;

    const filePath = path.join(uploadDir, filename);

    if (!fs.existsSync(filePath)) {
      return res.status(404).json({
        success: false,
        message: "QR Code not found",
      });
    }

    fs.unlinkSync(filePath);

    let qrData = JSON.parse(fs.readFileSync(dataFile));

    qrData = qrData.filter((item) => item.filename !== filename);

    fs.writeFileSync(dataFile, JSON.stringify(qrData, null, 2));

    res.json({
      success: true,
      message: "QR Code Deleted Successfully",
    });
  } catch (error) {
    next(error);
  }
};

// Download QR Code
const downloadQRCode = (req, res, next) => {
  try {
    const { filename } = req.params;

    const filePath = path.join(uploadDir, filename);

    if (!fs.existsSync(filePath)) {
      return res.status(404).json({
        success: false,
        message: "QR Code not found",
      });
    }

    res.download(filePath);
  } catch (error) {
    next(error);
  }
};

module.exports = {
  generateQR,
  listQRCodes,
  scanQRCode,
  deleteQRCode,
  downloadQRCode,
};