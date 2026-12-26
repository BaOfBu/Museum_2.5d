import Phaser from 'phaser';
import { Gender } from './state';
import { characterConfig, charTextureRef } from './textures';

const SPEED = 150;

export class Player extends Phaser.Physics.Arcade.Sprite {
  private gender: Gender;
  private dir: 'down' | 'up' | 'left' | 'right' = 'down';

  constructor(scene: Phaser.Scene, x: number, y: number, gender: Gender) {
    const ref = charTextureRef(gender, 'down');
    super(scene, x, y, ref.key, ref.frame);
    this.setOrigin(0.5, 1);
    scene.add.existing(this);
    scene.physics.add.existing(this);
    this.setScale(characterConfig.scale);
    const body = this.body as Phaser.Physics.Arcade.Body;
    body.setSize(characterConfig.bodyW, characterConfig.bodyH);
    body.setOffset(characterConfig.bodyOffsetX, characterConfig.bodyOffsetY);
    body.setCollideWorldBounds(true);
    this.setDepth(this.y);
    this.gender = gender;
  }

  setGender(gender: Gender): void {
    this.gender = gender;
    this.setCharFrame(this.dir);
  }

  private setCharFrame(dir: string): void {
    const ref = charTextureRef(this.gender, dir);
    this.setTexture(ref.key);
  }

  update(vx: number, vy: number): void {
    this.setVelocity(vx * SPEED, vy * SPEED);
    this.setDepth(this.y);

    const moving = vx !== 0 || vy !== 0;
    if (moving) {
      if (Math.abs(vx) > Math.abs(vy)) {
        this.dir = vx < 0 ? 'left' : 'right';
      } else {
        this.dir = vy < 0 ? 'up' : 'down';
      }
    }

    const animKey = `anim_${this.gender}_${this.dir}`;
    if (moving) {
      this.play(animKey);
    } else {
      this.anims.stop();
      this.setCharFrame(this.dir);
    }
  }
}
