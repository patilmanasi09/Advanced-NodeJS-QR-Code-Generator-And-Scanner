const Jimp = require("jimp");
const QrCode = require("qrcode-reader");

const scanQR = (filePath) => {
  return new Promise((resolve, reject) => {
    Jimp.read(filePath)
      .then((image) => {
        const qr = new QrCode();

        qr.callback = (err, value) => {
          if (err) {
            return reject(err);
          }

          resolve(value.result);
        };

        qr.decode(image.bitmap);
      })
      .catch((err) => {
        reject(err);
      });
  });
};

module.exports = scanQR;