import Phaser from 'phaser';
import { BootScene } from './scenes/BootScene';
import { MuseumScene } from './scenes/MuseumScene';

const game = new Phaser.Game({
  type: Phaser.AUTO,
  parent: 'game-container',
  width: 960,
  height: 640,
  pixelArt: true,
  roundPixels: true,
  backgroundColor: '#171210',
  scale: {
    mode: Phaser.Scale.FIT,
    autoCenter: Phaser.Scale.CENTER_BOTH,
  },
  physics: {
    default: 'arcade',
    arcade: { debug: false },
  },
  scene: [BootScene, MuseumScene],
});

// Debug hook (used for automated smoke tests and console debugging)
(window as unknown as Record<string, unknown>).__MUSEUM__ = game;
