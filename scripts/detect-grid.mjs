import { Jimp } from 'jimp';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.join(__dirname, '..');
const src = path.join(root, 'public/assets/character/character_sprite.jpg');

const image = await Jimp.read(src);
const W = image.width;
const H = image.height;
const data = image.bitmap.data;

const px = (x, y) => {
  const i = (y * W + x) * 4;
  return [data[i], data[i + 1], data[i + 2], data[i + 3]];
};

const [br, bgc, bb] = px(0, 0);
const THRESH = 70;
const isContent = (x, y) => {
  const [r, g, b, a] = px(x, y);
  if (a < 128) return false;
  return Math.abs(r - br) + Math.abs(g - bgc) + Math.abs(b - bb) > THRESH;
};

const rowProfile = new Array(H).fill(0);
const colProfile = new Array(W).fill(0);
for (let y = 0; y < H; y++) {
  for (let x = 0; x < W; x++) {
    if (isContent(x, y)) {
      rowProfile[y]++;
      colProfile[x]++;
    }
  }
}

function bands(profile, total, minFrac) {
  const t = total * minFrac;
  const out = [];
  let s = -1;
  for (let i = 0; i < profile.length; i++) {
    const on = profile[i] > t;
    if (on && s === -1) s = i;
    if (!on && s !== -1) {
      out.push([s, i - 1]);
      s = -1;
    }
  }
  if (s !== -1) out.push([s, profile.length - 1]);
  return out;
}

const rowBands = bands(rowProfile, W, 0.02);
const colBands = bands(colProfile, H, 0.02);
const rows = rowBands.length;
const cols = colBands.length;

// Uniform cell: expand each band to the mid-gap with its neighbours so the
// 8 frames tile the content area evenly.
function cells(bandList, imageMin, imageMax) {
  const out = [];
  for (let i = 0; i < bandList.length; i++) {
    const [s, e] = bandList[i];
    let lo = i === 0 ? imageMin : (bandList[i - 1][1] + s) / 2;
    let hi = i === bandList.length - 1 ? imageMax : (e + bandList[i + 1][0]) / 2;
    out.push([Math.round(lo), Math.round(hi)]);
  }
  return out;
}

const rowCells = cells(rowBands, 0, H - 1);
const colCells = cells(colBands, 0, W - 1);

console.log(`Image: ${W}x${H}  ->  ${rows} rows x ${cols} cols = ${rows * cols} frames`);
console.log('Row cells (y):');
rowCells.forEach(([lo, hi], i) => console.log(`  row ${i}: y=${lo}..${hi}  h=${hi - lo + 1}`));
console.log('Col cells (x):');
colCells.forEach(([lo, hi], i) => console.log(`  col ${i}: x=${lo}..${hi}  w=${hi - lo + 1}`));

// per-cell content bounds (to confirm nothing is clipped)
console.log('\nPer-cell content bounds (should sit inside the cell):');
for (let r = 0; r < rows; r++) {
  for (let c = 0; c < cols; c++) {
    const [cy0, cy1] = rowCells[r];
    const [cx0, cx1] = colCells[c];
    let minx = cx1, maxx = cx0, miny = cy1, maxy = cy0, found = false;
    for (let y = cy0; y <= cy1; y++) {
      for (let x = cx0; x <= cx1; x++) {
        if (isContent(x, y)) {
          found = true;
          if (x < minx) minx = x;
          if (x > maxx) maxx = x;
          if (y < miny) miny = y;
          if (y > maxy) maxy = y;
        }
      }
    }
    const w = maxx - minx + 1;
    const h = maxy - miny + 1;
    console.log(`  (${r},${c}): content x=${minx}..${maxx} y=${miny}..${maxy}  ${w}x${h}`);
  }
}
