import { PaintingData } from '../data/paintings';

export function paintingImageSrc(
  textures: Phaser.Textures.TextureManager,
  data: PaintingData
): string {
  if (data.image) return `assets/paintings/${data.image}`;
  const tex = textures.get(`painting_${data.id}`);
  if (!tex) return '';
  const src = tex.getSourceImage() as HTMLCanvasElement | HTMLImageElement;
  const canvas = document.createElement('canvas');
  canvas.width = src.width;
  canvas.height = src.height;
  const ctx = canvas.getContext('2d');
  if (!ctx) return '';
  ctx.imageSmoothingEnabled = false;
  ctx.drawImage(src, 0, 0);
  return canvas.toDataURL();
}

export const PaintingModal = {
  open: false,
  onClose: null as null | (() => void),
  pages: [] as string[],
  pageIdx: 0,

  show(data: PaintingData, textures: Phaser.Textures.TextureManager, onClose: () => void): void {
    const el = document.getElementById('painting-dialogue');
    if (!el) return;
    this.open = true;
    this.onClose = onClose;
    this.pages = data.pages;
    this.pageIdx = 0;
    (document.getElementById('painting-dialogue-img') as HTMLImageElement).src =
      paintingImageSrc(textures, data);
    document.getElementById('painting-dialogue-title')!.textContent = data.title;
    this.renderPage();
    el.classList.remove('hidden');
  },

  renderPage(): void {
    document.getElementById('painting-dialogue-desc')!.innerHTML = this.pages[this.pageIdx];
    const cont = document.querySelector('.dialogue-continue')!;
    cont.textContent = this.pageIdx < this.pages.length - 1 ? '▶' : '▼';
  },

  advance(): void {
    if (!this.open) return;
    if (this.pageIdx < this.pages.length - 1) {
      this.pageIdx++;
      this.renderPage();
    } else {
      this.close();
    }
  },

  close(): void {
    const el = document.getElementById('painting-dialogue');
    if (!el || !this.open) return;
    this.open = false;
    el.classList.add('hidden');
    const cb = this.onClose;
    this.onClose = null;
    cb?.();
  },
};

document.getElementById('painting-dialogue')?.addEventListener('click', () => PaintingModal.advance());
