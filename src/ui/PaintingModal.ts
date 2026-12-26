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

  show(data: PaintingData, textures: Phaser.Textures.TextureManager, onClose: () => void): void {
    const el = document.getElementById('painting-modal');
    if (!el) return;
    this.open = true;
    this.onClose = onClose;
    (document.getElementById('painting-modal-img') as HTMLImageElement).src =
      paintingImageSrc(textures, data);
    document.getElementById('painting-modal-title')!.textContent = data.title;
    document.getElementById('painting-modal-desc')!.innerHTML = data.description;
    el.classList.remove('hidden');
  },

  close(): void {
    const el = document.getElementById('painting-modal');
    if (!el || !this.open) return;
    this.open = false;
    el.classList.add('hidden');
    const cb = this.onClose;
    this.onClose = null;
    cb?.();
  },
};

document.getElementById('painting-modal-close')?.addEventListener('click', () => PaintingModal.close());
document.getElementById('painting-modal')?.addEventListener('click', (e) => {
  if (e.target === e.currentTarget) PaintingModal.close();
});
