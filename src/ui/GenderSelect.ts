import Phaser from 'phaser';
import { Gender } from '../game/state';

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
      const tex = game.textures.get(`char_${gender}_down_0`);
      if (!tex) return;
      const src = tex.getSourceImage() as HTMLCanvasElement | HTMLImageElement;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;
      ctx.imageSmoothingEnabled = false;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(src, 0, 0, 16, 16, 0, 0, canvas.width, canvas.height);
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
