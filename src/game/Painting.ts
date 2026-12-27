import Phaser from 'phaser';
import { TILE } from '../data/map';
import { PaintingData } from '../data/paintings';
import { Slot } from '../data/slots';

export class Painting extends Phaser.GameObjects.Container {
  readonly info: PaintingData;
  private badge: Phaser.GameObjects.Image;
  private hint: Phaser.GameObjects.Rectangle;

  constructor(
    scene: Phaser.Scene,
    info: PaintingData,
    slot: Slot,
    textureKey: string,
    onTap: (painting: Painting) => void
  ) {
    super(scene, slot.x * TILE + TILE / 2, slot.y * TILE + TILE / 2);
    this.info = info;

    const art = scene.add.image(0, 0, textureKey);
    art.setDisplaySize(24, 20);
    this.badge = scene.add.image(11, -9, 'seen_badge');
    this.badge.setDisplaySize(12, 12);
    this.hint = scene.add.rectangle(0, 0, 32, 30, 0xffffff, 0);
    this.hint.setStrokeStyle(2, 0xffffff, 0.9);
    this.hint.setVisible(false);

    this.add([art, this.badge, this.hint]);
    this.setDepth((slot.y + 1) * TILE + 1);
    this.setSize(160, 144);
    this.setInteractive(
      new Phaser.Geom.Rectangle(-80, -72, 160, 144),
      Phaser.Geom.Rectangle.Contains
    );
    this.on('pointerdown', () => onTap(this));
  }

  setSeen(seen: boolean): void {
    this.badge.setVisible(seen);
  }

  setHint(inRange: boolean): void {
    this.hint.setVisible(inRange);
    if (!inRange) this.hint.setAlpha(0);
  }

  pulseHint(time: number): void {
    if (this.hint.visible) {
      this.hint.setAlpha(0.35 + 0.55 * Math.abs(Math.sin(time / 300)));
    }
  }
}
