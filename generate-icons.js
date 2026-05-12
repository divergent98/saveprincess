// Run with: node generate-icons.js
// Requires: npm install canvas
// Or open generate-icons.html in a browser and save manually.
const { createCanvas } = require('canvas');
const fs = require('fs');

function drawIcon(size) {
  const c = createCanvas(size, size);
  const ctx = c.getContext('2d');
  const s = size / 192;

  // Background
  const grad = ctx.createRadialGradient(size/2,size/2,0,size/2,size/2,size/2);
  grad.addColorStop(0,'#2a1040');
  grad.addColorStop(1,'#0a0618');
  ctx.fillStyle = grad;
  ctx.fillRect(0,0,size,size);

  // Moon
  ctx.fillStyle = '#fffff0';
  ctx.beginPath(); ctx.arc(size*0.75, size*0.25, size*0.14, 0, Math.PI*2); ctx.fill();

  // Castle silhouette
  const cx = size*0.5, cy = size*0.62;
  ctx.fillStyle = '#1e1234';
  ctx.fillRect(cx-size*0.22,cy-size*0.28,size*0.44,size*0.38);
  [cx-size*0.22,cx-size*0.1,cx+size*0.02,cx+size*0.1].forEach(x=>{
    ctx.fillRect(x,cy-size*0.36,size*0.08,size*0.1);
  });
  ctx.fillStyle = '#2a1a4a';
  ctx.fillRect(cx-size*0.34,cy-size*0.38,size*0.16,size*0.5);
  ctx.fillRect(cx+size*0.18,cy-size*0.38,size*0.16,size*0.5);
  ctx.fillStyle = '#ffd060';
  ctx.globalAlpha=0.8;
  ctx.fillRect(cx-size*0.1,cy-size*0.28,size*0.08,size*0.09);
  ctx.fillRect(cx+size*0.02,cy-size*0.28,size*0.08,size*0.09);
  ctx.globalAlpha=1;

  // Knight figure
  ctx.fillStyle = '#778899';
  ctx.fillRect(cx-size*0.05,cy+size*0.04,size*0.1,size*0.12);
  ctx.fillStyle = '#889aaa';
  ctx.fillRect(cx-size*0.06,cy-size*0.04,size*0.12,size*0.1);
  ctx.fillStyle = '#dd4422';
  ctx.fillRect(cx-size*0.02,cy-size*0.1,size*0.04,size*0.08);

  return c.toBuffer('image/png');
}

try {
  fs.writeFileSync('icons/icon-192.png', drawIcon(192));
  fs.writeFileSync('icons/icon-512.png', drawIcon(512));
  console.log('Icons generated!');
} catch(e) {
  console.log('Install canvas: npm install canvas');
}
