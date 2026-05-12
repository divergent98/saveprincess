#!/usr/bin/env node
// Creates minimal valid PNG icons using only Node built-ins (no npm needed)
// Run: node make-icons.js
const fs = require('fs');
const zlib = require('zlib');

function crc32(buf) {
  let crc = 0xFFFFFFFF;
  const table = [];
  for (let i = 0; i < 256; i++) {
    let c = i;
    for (let j = 0; j < 8; j++) c = (c & 1) ? (0xEDB88320 ^ (c >>> 1)) : (c >>> 1);
    table[i] = c;
  }
  for (let i = 0; i < buf.length; i++) crc = table[(crc ^ buf[i]) & 0xFF] ^ (crc >>> 8);
  return (crc ^ 0xFFFFFFFF) >>> 0;
}

function chunk(type, data) {
  const len = Buffer.alloc(4); len.writeUInt32BE(data.length);
  const t = Buffer.from(type);
  const crcBuf = Buffer.concat([t, data]);
  const c = Buffer.alloc(4); c.writeUInt32BE(crc32(crcBuf));
  return Buffer.concat([len, t, data, c]);
}

function makePNG(size) {
  // Simple solid-color PNG with a castle silhouette shape
  // RGBA pixel data
  const pixels = [];
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      // Background: deep purple gradient
      const nx = x / size, ny = y / size;
      const dist = Math.sqrt((nx-0.5)**2 + (ny-0.5)**2);
      let r = Math.round(10 + 32 * (1-dist));
      let g = Math.round(4 + 10 * (1-dist));
      let b = Math.round(24 + 40 * (1-dist));
      let a = 255;

      // Moon: upper right
      const mx = size*0.75, my = size*0.25, mr = size*0.14;
      if ((x-mx)**2 + (y-my)**2 < mr**2) { r=255; g=255; b=240; }

      // Castle body
      const cx = size*0.5, cy = size*0.62;
      if (x > cx-size*.22 && x < cx+size*.22 && y > cy-size*.28 && y < cy+size*.1) {
        r=30; g=18; b=52;
      }
      // Battlements
      const bPos = [cx-size*.22, cx-size*.10, cx+size*.02, cx+size*.10];
      for (const bx of bPos) {
        if (x >= bx && x < bx+size*.08 && y >= cy-size*.36 && y < cy-size*.28) { r=30; g=18; b=52; }
      }
      // Towers
      if ((x > cx-size*.34 && x < cx-size*.18) || (x > cx+size*.18 && x < cx+size*.34)) {
        if (y > cy-size*.38 && y < cy+size*.1) { r=42; g=26; b=74; }
      }
      // Windows glow
      if ((x > cx-size*.10 && x < cx-size*.02) || (x > cx+size*.02 && x < cx+size*.10)) {
        if (y > cy-size*.28 && y < cy-size*.19) { r=255; g=208; b=96; }
      }
      // Knight body
      if (x > cx-size*.05 && x < cx+size*.05 && y > cy+size*.04 && y < cy+size*.16) { r=119; g=136; b=153; }
      if (x > cx-size*.06 && x < cx+size*.06 && y > cy-size*.04 && y < cy+size*.06) { r=136; g=154; b=170; }
      // Helmet plume
      if (x > cx-size*.02 && x < cx+size*.02 && y > cy-size*.10 && y < cy-size*.02) { r=221; g=68; b=34; }
      // Flag
      if (x > cx-size*.01 && x < cx+size*.01 && y > cy-size*.22 && y < cy-size*.12) { r=255; g=215; b=0; }

      pixels.push(r, g, b, a);
    }
  }

  // Build raw image data with filter bytes
  const raw = [];
  for (let y = 0; y < size; y++) {
    raw.push(0); // filter byte: None
    for (let x = 0; x < size; x++) {
      const i = (y * size + x) * 4;
      raw.push(pixels[i], pixels[i+1], pixels[i+2], pixels[i+3]);
    }
  }

  const compressed = zlib.deflateSync(Buffer.from(raw), { level: 6 });

  const sig = Buffer.from([137,80,78,71,13,10,26,10]);
  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(size, 0);
  ihdr.writeUInt32BE(size, 4);
  ihdr[8] = 8;  // bit depth
  ihdr[9] = 6;  // color type: RGBA
  ihdr[10] = 0; ihdr[11] = 0; ihdr[12] = 0;

  return Buffer.concat([
    sig,
    chunk('IHDR', ihdr),
    chunk('IDAT', compressed),
    chunk('IEND', Buffer.alloc(0))
  ]);
}

if (!fs.existsSync('icons')) fs.mkdirSync('icons');
fs.writeFileSync('icons/icon-192.png', makePNG(192));
fs.writeFileSync('icons/icon-512.png', makePNG(512));
console.log('Icons created: icons/icon-192.png, icons/icon-512.png');
