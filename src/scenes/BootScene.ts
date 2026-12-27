import Phaser from 'phaser';
import { PAINTINGS } from '../data/paintings';
import {
  CHAR_DIRS,
  charFrameFile,
  charTextureKey,
  generateAllTextures,
  makePaintingTexture,
} from '../game/textures';

export class BootScene extends Phaser.Scene {
  constructor() {
    super('Boot');
  }

  preload(): void {
    PAINTINGS.forEach((p) => {
      if (p.image) {
        this.load.image(`painting_${p.id}`, `assets/paintings/${p.image}`);
      }
    });
    this.load.image('wall_logo', 'assets/paintings/logo.png');
    for (const gender of ['boy', 'girl']) {
      for (const dir of CHAR_DIRS) {
        this.load.image(charTextureKey(gender, dir), charFrameFile(gender, dir));
      }
    }
  }

  create(): void {
    generateAllTextures(this);
    PAINTINGS.forEach((p, i) => {
      const key = `painting_${p.id}`;
      if (p.image && this.textures.exists(key)) {
        this.smoothDownscale(key);
      } else if (p.image && !this.textures.exists(key)) {
        makePaintingTexture(this, key, i);
      }
    });
    if (this.textures.exists('wall_logo')) {
      this.downscaleLogo();
    }
    this.scene.start('Museum');
  }

  private downscaleLogo(): void {
    const key = 'wall_logo';
    const tex = this.textures.get(key);
    const src = tex.getSourceImage() as HTMLImageElement;
    const MAX_W = 512;
    if (src.width <= MAX_W) return;
    const scale = MAX_W / src.width;
    const W = MAX_W;
    const H = Math.round(src.height * scale);
    const canvas = document.createElement('canvas');
    canvas.width = W;
    canvas.height = H;
    const ctx = canvas.getContext('2d')!;
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = 'high';
    ctx.drawImage(src, 0, 0, W, H);
    this.textures.remove(key);
    this.textures.addCanvas(key, canvas);
  }

  private smoothDownscale(key: string): void {
    const tex = this.textures.get(key);
    const src = tex.getSourceImage() as HTMLImageElement;
    const W = 24, H = 20;
    if (src.width <= W && src.height <= H) return;

    const canvas = document.createElement('canvas');
    canvas.width = W;
    canvas.height = H;
    const ctx = canvas.getContext('2d')!;
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = 'high';

    const FRAME = 1;
    ctx.fillStyle = '#5a3a1a';
    ctx.fillRect(0, 0, W, H);

    const ix = FRAME, iy = FRAME;
    const iw = W - FRAME * 2, ih = H - FRAME * 2;
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(ix, iy, iw, ih);

    const srcRatio = src.width / src.height;
    const dstRatio = iw / ih;
    let dw: number, dh: number, dx: number, dy: number;
    if (srcRatio > dstRatio) {
      dw = iw;
      dh = iw / srcRatio;
      dx = ix;
      dy = iy + (ih - dh) / 2;
    } else {
      dh = ih;
      dw = ih * srcRatio;
      dx = ix + (iw - dw) / 2;
      dy = iy;
    }
    ctx.drawImage(src, 0, 0, src.width, src.height, dx, dy, dw, dh);

    this.textures.remove(key);
    this.textures.addCanvas(key, canvas);
  }
}
