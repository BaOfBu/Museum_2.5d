import Phaser from 'phaser';
import { PAINTINGS } from '../data/paintings';
import { generateAllTextures, makePaintingTexture } from '../game/textures';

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
  }

  create(): void {
    generateAllTextures(this);
    // Any painting whose image failed to load (404, or not a valid image)
    // gets a generated placeholder under the same texture key.
    PAINTINGS.forEach((p, i) => {
      if (p.image && !this.textures.exists(`painting_${p.id}`)) {
        makePaintingTexture(this, `painting_${p.id}`, i);
      }
    });
    this.scene.start('Museum');
  }
}
