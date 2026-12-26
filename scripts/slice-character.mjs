import { Jimp } from 'jimp';
import path from 'node:path';
import fs from 'node:fs';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.join(__dirname, '..');
const src = path.join(root, 'public/assets/character/character_sprite.jpg');
const outDir = path.join(root, 'public/assets/character/frames');
fs.mkdirSync(outDir, { recursive: true });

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

// uniform cut size (a bit larger than the biggest content blob)
const CUT_W = 320;
const CUT_H = 490;

function contentCenter(band) {
  return [(band[0] + band[1]) / 2, band[1] - band[0] + 1];
}

function removeBackground(img) {
  const w = img.width;
  const h = img.height;
  const d = img.bitmap.data;
  const isBg = (i) => d[i] > 235 && d[i + 1] > 235 && d[i + 2] > 235;
  const visited = new Uint8Array(w * h);
  const stack = [];
  for (let x = 0; x < w; x++) {
    stack.push(x, (h - 1) * w + x);
  }
  for (let y = 0; y < h; y++) {
    stack.push(y * w, y * w + w - 1);
  }
  while (stack.length) {
    const idx = stack.pop();
    if (visited[idx]) continue;
    visited[idx] = 1;
    const i = idx * 4;
    if (!isBg(i)) continue;
    d[i + 3] = 0;
    const x = idx % w;
    const y = (idx / w) | 0;
    if (x > 0) stack.push(idx - 1);
    if (x < w - 1) stack.push(idx + 1);
    if (y > 0) stack.push(idx - w);
    if (y < h - 1) stack.push(idx + w);
  }
}

const manifest = [];
for (let r = 0; r < rows; r++) {
  for (let c = 0; c < cols; c++) {
    const [cx] = contentCenter(colBands[c]);
    const [cy] = contentCenter(rowBands[r]);
    let x0 = Math.round(cx - CUT_W / 2);
    let y0 = Math.round(cy - CUT_H / 2);
    x0 = Math.max(0, Math.min(x0, W - CUT_W));
    y0 = Math.max(0, Math.min(y0, H - CUT_H));
    const frame = image.clone().crop({ x: x0, y: y0, w: CUT_W, h: CUT_H });
    removeBackground(frame);
    const name = `frame_${r}_${c}.png`;
    await frame.write(path.join(outDir, name));
    manifest.push({ row: r, col: c, file: name, cutX: x0, cutY: y0 });
  }
}

console.log(`Sliced ${rows * cols} frames (${CUT_W}x${CUT_H}) -> ${outDir}`);
manifest.forEach((m) => console.log(`  ${m.file}  (cut at ${m.cutX},${m.cutY})`));
