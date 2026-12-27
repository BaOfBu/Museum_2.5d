import Phaser from 'phaser';
import { Gender } from '../game/state';
import { characterConfig, charTextureKey } from '../game/textures';

export const GenderSelect = {
  open: false,

  show(game: Phaser.Game, onPick: (gender: Gender) => void): void {
    const el = document.getElementById('gender-overlay');
    if (!el) return;
    this.open = true;
    el.classList.remove('hidden');

    el.querySelectorAll<HTMLButtonElement>('.gender-card').forEach((card) => {
      const gender = card.dataset.gender as Gender;
      const canvas = card.querySelector('canvas');
      if (!canvas) return;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;
      ctx.imageSmoothingEnabled = false;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const tex = game.textures.get(charTextureKey(gender, 'down'));
      if (!tex) return;
      const src = tex.getSourceImage() as HTMLImageElement | HTMLCanvasElement;
      if (characterConfig.mode === 'sheet') {
        const sw = src.width, sh = src.height;
        const scale = Math.min(canvas.width / sw, canvas.height / sh);
        const dw = sw * scale, dh = sh * scale;
        const dx = (canvas.width - dw) / 2, dy = (canvas.height - dh) / 2;
        ctx.drawImage(src, dx, dy, dw, dh);
      } else {
        ctx.drawImage(src, 0, 0, 16, 24, 0, 0, canvas.width, canvas.height);
      }
    });

    el.querySelectorAll<HTMLButtonElement>('.gender-card').forEach((card) => {
      card.onclick = () => {
        if (!this.open) return;
        this.open = false;
        el.classList.add('hidden');
        onPick(card.dataset.gender as Gender);
      };
    });
  },
};
