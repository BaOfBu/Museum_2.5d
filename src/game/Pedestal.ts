import Phaser from 'phaser';
import { TILE } from '../data/map';

// A museum display pedestal with a sealed letter on top and a bouncing
// arrow that draws the player's attention. Behaves exactly like a Painting
// (white pulsing outline when in range, same interaction).
export class Pedestal extends Phaser.GameObjects.Container {
  opened = false;
  private arrow: Phaser.GameObjects.Image;
  private hint: Phaser.GameObjects.Rectangle;

  constructor(scene: Phaser.Scene, tileX: number, tileY: number, onTap: () => void) {
    const cx = tileX * TILE + TILE / 2;
    const floorY = (tileY + 1) * TILE;
    super(scene, cx, floorY);
    this.opened = false;

    // --- Pedestal body (base + column + top + sealed letter) ---
    const g = scene.make.graphics();
    g.fillStyle(0x6b5844);
    g.fillRect(2, 26, 20, 6);
    g.fillStyle(0x8a7460);
    g.fillRect(6, 14, 12, 12);
    g.fillStyle(0x5a4a38);
    g.fillRect(4, 11, 16, 3);
    g.fillStyle(0x5b9bd5);
    g.fillRect(6, 3, 12, 8);
    g.fillStyle(0x7db8e8);
    g.fillTriangle(6, 3, 18, 3, 12, 9);
    g.fillStyle(0xe74c3c);
    g.fillCircle(12, 8, 2);
    g.generateTexture('pedestal_tex', 24, 32);
    g.destroy();

    const body = scene.add.image(0, 0, 'pedestal_tex').setOrigin(0.5, 1);

    // --- Bouncing arrow pointing down at the letter (centered, vivid) ---
    const ag = scene.make.graphics();
    ag.fillStyle(0xffff00);
    ag.fillTriangle(6, 10, 1, 1, 11, 1);
    ag.generateTexture('pedestal_arrow_tex', 12, 11);
    ag.destroy();
    this.arrow = scene.add.image(0, -38, 'pedestal_arrow_tex').setOrigin(0.5, 0.5);

    // --- White pulsing outline (same as Painting) ---
    this.hint = scene.add.rectangle(0, -16, 34, 38, 0xffffff, 0);
    this.hint.setStrokeStyle(2, 0xffffff, 0.9);
    this.hint.setVisible(false);

    this.add([body, this.arrow, this.hint]);
    this.setDepth(floorY + 2);

    // --- Static physics body so the player can't walk through it ---
    scene.physics.add.existing(this);
    const pb = this.body as Phaser.Physics.Arcade.StaticBody;
    pb.setSize(20, 14);
    pb.setOffset(0, -7);

    // --- Tap / click to open ---
    this.setSize(32, 44);
    this.setInteractive(
      new Phaser.Geom.Rectangle(-16, -44, 32, 44),
      Phaser.Geom.Rectangle.Contains
    );
    this.on('pointerdown', () => onTap());

    // --- Arrow bounce ---
    scene.tweens.add({
      targets: this.arrow,
      y: this.arrow.y - 5,
      duration: 450,
      yoyo: true,
      repeat: -1,
      ease: 'Sine.easeInOut',
    });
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

  setOpened(opened: boolean): void {
    if (this.opened) return;
    this.opened = true;
    this.arrow.setVisible(false);
    this.hint.setVisible(false);
  }
}
