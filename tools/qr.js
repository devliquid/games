// Makes a QR code SVG for a link and proves it scans back to the same link.
//   node tools/qr.js <url> <out.svg>
const QRCode = require('qrcode');
const { PNG } = require('pngjs');
const jsQR = require('jsqr');
const fs = require('fs');

const [url, out] = process.argv.slice(2);
if (!url || !out) { console.error('usage: node qr.js <url> <out.svg>'); process.exit(2); }

(async () => {
  const opts = { errorCorrectionLevel: 'M', margin: 4, color: { dark: '#000000', light: '#ffffff' } };

  // Read it back from a rendered image, the way a phone camera would.
  const png = PNG.sync.read(await QRCode.toBuffer(url, { ...opts, type: 'png', scale: 8 }));
  const found = jsQR(new Uint8ClampedArray(png.data), png.width, png.height);
  if (!found || found.data !== url) {
    console.error('QR check FAILED: read back ' + (found ? JSON.stringify(found.data) : 'nothing'));
    process.exit(1);
  }

  const svg = await QRCode.toString(url, { ...opts, type: 'svg' });
  fs.writeFileSync(out, svg);
  console.log('QR OK (version ' + found.version + '): ' + out);
})();
