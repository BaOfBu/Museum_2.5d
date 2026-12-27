import Phaser from 'phaser';
import { MAP_H, MAP_W, PLAYER_START, TILE, isSolidChar, tileAt } from '../data/map';
import { PAINTINGS } from '../data/paintings';
import { SLOTS } from '../data/slots';
import { Player } from '../game/Player';
import { Painting } from '../game/Painting';
import { Pedestal } from '../game/Pedestal';
import { Gender, clearState, loadState, saveState } from '../game/state';
import { GenderSelect } from '../ui/GenderSelect';
import { Joystick } from '../ui/Joystick';
import { LetterModal } from '../ui/LetterModal';
import { IntroLetterModal } from '../ui/IntroLetterModal';
import { PaintingModal } from '../ui/PaintingModal';
import { setHint, showToast } from '../ui/toast';

const INTERACT_RANGE = 64;

export class MuseumScene extends Phaser.Scene {
  private player!: Player;
  private paintings: Painting[] = [];
  private pedestal!: Pedestal;
  private seen = new Set<string>();
  private gender: Gender | null = null;
  private inputLocked = true;
  private letterUnlocked = false;
  private introLetterRead = false;
  private nearPainting: Painting | null = null;
  private nearPedestal = false;
  private lastHint: string | null = null;
  private joy: Joystick | null = null;
  private solids!: Phaser.Physics.Arcade.StaticGroup;
  private cursor!: Phaser.Types.Input.Keyboard.CursorKeys;
  private wasd!: { W: Phaser.Input.Keyboard.Key; A: Phaser.Input.Keyboard.Key; S: Phaser.Input.Keyboard.Key; D: Phaser.Input.Keyboard.Key };

  constructor() {
    super('Museum');
  }

  create(): void {
    const saved = loadState();
    this.seen = new Set(saved.seen.filter((id) => PAINTINGS.some((p) => p.id === id)));
    this.gender = saved.gender;
    this.introLetterRead = saved.introLetterRead;
    this.letterUnlocked = this.realSeenCount() >= this.realTotal();

    this.buildMap();
    // Confine the physics world to the museum so the player can never leave
    // the map, even if a wall were missing (backstop for setCollideWorldBounds).
    this.physics.world.setBounds(0, 0, MAP_W * TILE, MAP_H * TILE);
    this.player = new Player(this, PLAYER_START.x, PLAYER_START.y, this.gender ?? 'boy');
    this.physics.add.collider(this.player, this.solids);
    this.buildPaintings();
    this.buildWallDecorations();
    this.buildPedestal();

    const cam = this.cameras.main;
    cam.setBounds(0, 0, MAP_W * TILE, MAP_H * TILE);
    cam.setZoom(4);
    cam.startFollow(this.player, true, 0.12, 0.12);

    this.cursor = this.input.keyboard!.createCursorKeys();
    this.wasd = this.input.keyboard!.addKeys('W,A,S,D') as typeof this.wasd;
    this.input.keyboard!.on('keydown-E', () => this.tryInteract());
    this.input.keyboard!.on('keydown-SPACE', () => this.tryInteract());
    this.input.keyboard!.on('keydown-ESC', () => {
      if (IntroLetterModal.open) IntroLetterModal.close();
      else if (PaintingModal.open) PaintingModal.close();
      else if (LetterModal.open) LetterModal.close();
    });

    document.getElementById('hud')!.classList.remove('hidden');
    this.updateHud();
    if (this.letterUnlocked) {
      document.getElementById('hud-envelope')!.classList.add('visible');
    }
    document.getElementById('hud-reset')!.onclick = () => {
      if (confirm('Đặt lại toàn bộ tiến độ?')) {
        clearState();
        location.reload();
      }
    };
    document.getElementById('hud-envelope')!.onclick = () => {
      if (this.letterUnlocked) this.openLetter();
    };

    if ('ontouchstart' in window || navigator.maxTouchPoints > 0) {
      const base = document.getElementById('joystick')!;
      const knob = document.getElementById('joystick-knob')!;
      base.classList.remove('hidden');
      this.joy = new Joystick(base, knob);
    }

    if (this.gender) {
      this.inputLocked = false;
    } else {
      this.inputLocked = true;
      GenderSelect.show(this.game, (g) => {
        this.gender = g;
        this.player.setGender(g);
        saveState(g, [...this.seen], this.introLetterRead);
        this.inputLocked = false;
      });
    }
  }

  private buildMap(): void {
    this.solids = this.physics.add.staticGroup();
    for (let ty = 0; ty < MAP_H; ty++) {
      for (let tx = 0; tx < MAP_W; tx++) {
        const c = tileAt(tx, ty);
        const x = tx * TILE;
        const y = ty * TILE;
        if (c === '#') {
          const wall = this.add.image(x, y, 'wall').setOrigin(0).setDepth(y);
          this.solids.add(wall);
          continue;
        }
        this.add
          .image(x, y, (tx + ty) % 2 === 0 ? 'floor_0' : 'floor_1')
          .setOrigin(0)
          .setDepth(0);
        if (c === 'A' || c === 'D') {
          const tree = this.add
            .image(x + TILE / 2, y + TILE, c === 'A' ? 'tree_apricot' : 'tree_peach')
            .setOrigin(0.5, 1)
            .setDepth(y + 1);
          this.solids.add(tree);
          // collide only with the tile the trunk stands on (canopy overhang is walkable)
          const body = tree.body as Phaser.Physics.Arcade.StaticBody;
          body.setSize(TILE, TILE);
          body.setOffset(4, 8);
        }
      }
    }
  }

  private buildPaintings(): void {
    PAINTINGS.forEach((data, i) => {
      const slot = SLOTS[i];
      if (!slot) {
        console.warn(
          `Museum: no wall slot for painting "${data.id}". Add a slot in src/data/slots.ts.`
        );
        return;
      }
      const p = new Painting(this, data, slot, `painting_${data.id}`, (painting) =>
        this.onPaintingTap(painting)
      );
      this.add.existing(p);
      p.setSeen(this.seen.has(data.id));
      this.paintings.push(p);
    });
  }

  private buildWallDecorations(): void {
    try {
      if (this.textures.exists('wall_logo')) {
        const tex = this.textures.get('wall_logo');
        const src = tex.getSourceImage() as HTMLImageElement;
        const aspect = src.height / src.width;
        const logo = this.add.image(13 * TILE + TILE / 2, 1 * TILE + TILE / 2, 'wall_logo');
        logo.setDisplaySize(56, Math.round(56 * aspect));
        logo.setDepth(2 * TILE + 1);
      }
      if (this.textures.exists('door')) {
        const door = this.add.image(1 * TILE, 5 * TILE + 14, 'door');
        door.setOrigin(0, 0.5);
        door.setDepth(5 * TILE + 1);
      }
    } catch (e) {
      console.warn('Museum: wall decoration failed', e);
    }
  }

  private realTotal(): number {
    return PAINTINGS.filter((p) => !p.placeholder).length;
  }

  private realSeenCount(): number {
    return PAINTINGS.filter((p) => !p.placeholder && this.seen.has(p.id)).length;
  }

  private buildPedestal(): void {
    this.pedestal = new Pedestal(this, 4, 6, () => this.onPedestalTap());
    this.add.existing(this.pedestal);
    if (this.introLetterRead) this.pedestal.setOpened(true);
  }

  private onPedestalTap(): void {
    if (this.inputLocked || PaintingModal.open || LetterModal.open || IntroLetterModal.open)
      return;
    if (!this.nearPedestal) {
      showToast('Đến gần hơn để mở thư');
      return;
    }
    this.openIntroLetter();
  }

  private openIntroLetter(): void {
    IntroLetterModal.show(() => {
      if (!this.introLetterRead) {
        this.introLetterRead = true;
        this.pedestal.setOpened(true);
        saveState(this.gender, [...this.seen], this.introLetterRead);
      }
    });
  }

  private onPaintingTap(p: Painting): void {
    if (this.inputLocked || PaintingModal.open || LetterModal.open || IntroLetterModal.open)
      return;
    const d = Phaser.Math.Distance.Between(this.player.x, this.player.y, p.x, p.y);
    if (d < 80) {
      this.openPainting(p);
    } else {
      showToast('Đến gần hơn để xem tranh');
    }
  }

  private openPainting(p: Painting): void {
    PaintingModal.show(p.info, this.textures, () => {
      if (!this.seen.has(p.info.id)) {
        this.seen.add(p.info.id);
        saveState(this.gender, [...this.seen], this.introLetterRead);
        p.setSeen(true);
        this.updateHud();
        if (this.realSeenCount() >= this.realTotal()) {
          this.letterUnlocked = true;
          document.getElementById('hud-envelope')!.classList.add('visible');
          this.openLetter();
        }
      }
    });
  }

  private openLetter(): void {
    LetterModal.show(() => undefined);
  }

  private tryInteract(): void {
    if (this.inputLocked || PaintingModal.open || LetterModal.open || IntroLetterModal.open)
      return;
    if (this.nearPedestal) {
      this.openIntroLetter();
      return;
    }
    if (this.nearPainting) this.openPainting(this.nearPainting);
  }

  private updateHud(): void {
    document
      .getElementById('hud-counter')!
      .textContent = `Tranh đã xem: ${this.seen.size}/${PAINTINGS.length}`;
  }

  update(time: number): void {
    const blocked =
      this.inputLocked || PaintingModal.open || LetterModal.open || IntroLetterModal.open;
    if (blocked) {
      this.player.update(0, 0);
      return;
    }

    let vx = 0;
    let vy = 0;
    if (this.cursor.left.isDown || this.wasd.A.isDown) vx -= 1;
    if (this.cursor.right.isDown || this.wasd.D.isDown) vx += 1;
    if (this.cursor.up.isDown || this.wasd.W.isDown) vy -= 1;
    if (this.cursor.down.isDown || this.wasd.S.isDown) vy += 1;
    if (this.joy) {
      vx += this.joy.vector.x;
      vy += this.joy.vector.y;
    }
    const len = Math.hypot(vx, vy);
    if (len > 1) {
      vx /= len;
      vy /= len;
    }
    this.player.update(vx, vy);

    let near: Painting | null = null;
    let nearPed = false;
    let best = INTERACT_RANGE;
    for (const p of this.paintings) {
      const d = Phaser.Math.Distance.Between(this.player.x, this.player.y, p.x, p.y);
      if (d < best) {
        best = d;
        near = p;
        nearPed = false;
      }
    }
    if (!this.pedestal.opened) {
      const pedDist = Phaser.Math.Distance.Between(
        this.player.x,
        this.player.y,
        this.pedestal.x,
        this.pedestal.y
      );
      if (pedDist < best) {
        best = pedDist;
        near = null;
        nearPed = true;
      }
    }

    this.nearPainting = near;
    this.nearPedestal = nearPed;

    for (const p of this.paintings) p.setHint(p === near);
    this.pedestal.setHint(nearPed);

    const hintText = nearPed
      ? 'Nhấn E hoặc chạm vào bệ để mở'
      : near
        ? 'Nhấn E hoặc chạm vào tranh để xem'
        : null;
    if (hintText !== this.lastHint) {
      this.lastHint = hintText;
      setHint(hintText);
    }
    for (const p of this.paintings) p.pulseHint(time);
    this.pedestal.pulseHint(time);
  }
}
