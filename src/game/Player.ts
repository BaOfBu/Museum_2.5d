import Phaser from 'phaser';
import { Gender } from './state';

const SPEED = 150;

export class Player extends Phaser.Physics.Arcade.Sprite {
  private gender: Gender;
  private dir: 'down' | 'up' | 'left' | 'right' = 'down';

  constructor(scene: Phaser.Scene, x: number, y: number, gender: Gender) {
    super(scene, x, y, `char_${gender}_down_0`);
    scene.add.existing(this);
    scene.physics.add.existing(this);
    const body = this.body as Phaser.Physics.Arcade.Body;
    body.setSize(10, 8);
    body.setOffset(3, 12);
    body.setCollideWorldBounds(true);
    this.setDepth(this.y);
    this.gender = gender;
  }

  setGender(gender: Gender): void {
    this.gender = gender;
    this.setTexture(`char_${gender}_${this.dir === 'right' ? 'left' : this.dir}_0`);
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

    this.flipX = this.dir === 'right';
    const animDir = this.dir === 'right' ? 'left' : this.dir;
    const animKey = `anim_${this.gender}_${animDir}`;
    if (moving) {
      this.play(animKey, true);
    } else {
      this.anims.stop();
      this.setTexture(`char_${this.gender}_${animDir}_0`);
    }
  }
}
