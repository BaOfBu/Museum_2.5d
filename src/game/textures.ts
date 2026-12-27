import Phaser from 'phaser';

// All placeholder art is generated at boot so the project runs with zero
// binary assets. Drop real files into public/assets/ (see README) and they
// take over automatically.

interface CharColors {
  skin: number;
  hair: number;
  shirt: number;
  pants: number;
  shoe: number;
  girl: boolean;
}

// "Thanh niên Việt Nam" volunteer look: warm skin, black hair,
// blue volunteer shirt (áo xanh tình nguyện) with the Youth Union emblem.
const BOY: CharColors = {
  skin: 0xe6b98f,
  hair: 0x1a1208,
  shirt: 0x2a62b8,
  pants: 0x2e3a4a,
  shoe: 0x241a10,
  girl: false,
};

const GIRL: CharColors = {
  skin: 0xe6b98f,
  hair: 0x1a1208,
  shirt: 0x2a62b8,
  pants: 0x3a2e4a,
  shoe: 0x4a2a1a,
  girl: true,
};

// Player character: pre-sliced frames in public/assets/character/frames/.
// The original 2x4 sheet is laid out as 2 genders (rows) x 4 directions (cols):
//   row 0 (frame_0_*) = boy, row 1 (frame_1_*) = girl
//   columns in the order [down, left, up, right]
// Each cell is a single pose (no walk-cycle frames).
export const CHARACTER_SHEET = {
  frameW: 320,
  frameH: 490,
  genderRow: { boy: 0, girl: 1 } as Record<string, number>,
  dirCol: { down: 0, left: 1, up: 2, right: 3 } as Record<string, number>,
};

export const CHAR_DIRS = ['down', 'up', 'left', 'right'] as const;

export const characterConfig = {
  mode: 'generated' as 'sheet' | 'generated',
  scale: 1,
  bodyW: 10,
  bodyH: 8,
  bodyOffsetX: 3,
  bodyOffsetY: 12,
};

export function charTextureKey(gender: string, dir: string): string {
  return `char_${gender}_${dir}`;
}

export function charFrameFile(gender: string, dir: string): string {
  return `assets/character/frames/frame_${CHARACTER_SHEET.genderRow[gender]}_${CHARACTER_SHEET.dirCol[dir]}.png`;
}

export function charTextureRef(
  gender: string,
  dir: string
): { key: string; frame?: number } {
  return { key: charTextureKey(gender, dir) };
}

// Ho Chi Minh Communist Youth Union emblem: red disc + yellow 5-point star.
// Drawn in a 5x5 box at (lx, ly).
function drawLogo(g: Phaser.GameObjects.Graphics, lx: number, ly: number): void {
  const RED = 0xd42b2b;
  const YELLOW = 0xffd200;
  const px = (col: number, row: number, color: number) => {
    g.fillStyle(color);
    g.fillRect(lx + col, ly + row, 1, 1);
  };
  // red disc (5x5)
  const DISC = [
    '.###.',
    '#####',
    '#####',
    '#####',
    '.###.',
  ];
  // yellow 5-point star (pointing up)
  const STAR = [
    '..#..',
    '.###.',
    '#####',
    '.#.#.',
    '#...#',
  ];
  for (let row = 0; row < 5; row++) {
    for (let col = 0; col < 5; col++) {
      if (DISC[row][col] === '#') px(col, row, RED);
      if (STAR[row][col] === '#') px(col, row, YELLOW);
    }
  }
}

type Dir = 'down' | 'up' | 'left' | 'right';
type Frame = 0 | 1 | 2;

function drawChar(
  g: Phaser.GameObjects.Graphics,
  c: CharColors,
  dir: Dir,
  frame: Frame
): void {
  const r = (x: number, y: number, w: number, h: number, color: number) => {
    g.fillStyle(color);
    g.fillRect(x, y, w, h);
  };

  // legs (drawn first so body overlaps)
  if (c.girl) {
    const legL = frame === 1 ? 2 : 3;
    const legR = frame === 2 ? 2 : 3;
    r(5, 19 + (3 - legL), 2, legL, c.skin);
    r(9, 19 + (3 - legR), 2, legR, c.skin);
    r(5, 22, 2, 1, c.shoe);
    r(9, 22, 2, 1, c.shoe);
  } else {
    const legL = frame === 1 ? 3 : 4;
    const legR = frame === 2 ? 3 : 4;
    r(5, 19, 3, legL, c.pants);
    r(8, 19, 3, legR, c.pants);
    r(5, 22, 3, 1, c.shoe);
    r(8, 22, 3, 1, c.shoe);
  }

  // body / shirt (10 rows tall to host the emblem)
  r(3, 8, 10, 10, c.shirt);
  // arms
  r(2, 8, 1, 6, c.shirt);
  r(13, 8, 1, 6, c.shirt);
  r(2, 14, 1, 1, c.skin);
  r(13, 14, 1, 1, c.skin);
  // Youth Union emblem on the chest
  drawLogo(g, 5, 10);

  // head
  r(5, 2, 6, 6, c.skin);
  if (dir === 'down') {
    r(5, 1, 6, 2, c.hair);
    r(5, 3, 1, 3, c.hair);
    r(10, 3, 1, 3, c.hair);
    r(6, 5, 1, 1, 0x2a1a0a);
    r(9, 5, 1, 1, 0x2a1a0a);
    if (c.girl) {
      r(4, 3, 1, 8, c.hair);
      r(11, 3, 1, 8, c.hair);
    }
  } else if (dir === 'up') {
    r(5, 1, 6, 2, c.hair);
    r(5, 3, 6, 6, c.hair);
    if (c.girl) {
      r(4, 3, 1, 9, c.hair);
      r(11, 3, 1, 9, c.hair);
    }
  } else if (dir === 'left') {
    // left-facing profile
    r(5, 1, 6, 2, c.hair);
    r(8, 3, 3, 6, c.hair);
    r(6, 5, 1, 1, 0x2a1a0a);
    if (c.girl) {
      r(8, 3, 3, 8, c.hair);
    }
  } else {
    // right-facing profile (mirror of left)
    r(5, 1, 6, 2, c.hair);
    r(4, 3, 3, 6, c.hair);
    r(8, 5, 1, 1, 0x2a1a0a);
    if (c.girl) {
      r(4, 3, 3, 8, c.hair);
    }
  }
}

function genCharacters(scene: Phaser.Scene): void {
  const genders: Array<[string, CharColors]> = [
    ['boy', BOY],
    ['girl', GIRL],
  ];
  for (const [name, colors] of genders) {
    for (const dir of ['down', 'up', 'left', 'right'] as Dir[]) {
      const g = scene.make.graphics({ x: 0, y: 0 });
      drawChar(g, colors, dir, 0);
      g.generateTexture(`char_${name}_${dir}`, 16, 24);
      g.destroy();
    }
  }
}

function genCharacterAnims(scene: Phaser.Scene): void {
  for (const name of ['boy', 'girl']) {
    for (const dir of ['down', 'up', 'left', 'right'] as Dir[]) {
      scene.anims.create({
        key: `anim_${name}_${dir}`,
        frames: [{ key: `char_${name}_${dir}` }],
        frameRate: 8,
        repeat: -1,
      });
    }
  }
}

function setupCharacterFrames(scene: Phaser.Scene): boolean {
  if (!scene.textures.exists(charTextureKey('boy', 'down'))) return false;

  const frameW = CHARACTER_SHEET.frameW;
  const frameH = CHARACTER_SHEET.frameH;

  for (const gender of ['boy', 'girl']) {
    for (const dir of CHAR_DIRS) {
      scene.anims.create({
        key: `anim_${gender}_${dir}`,
        frames: [{ key: charTextureKey(gender, dir) }],
        frameRate: 8,
        repeat: -1,
      });
    }
  }

  const k = Math.max(1, Math.round(frameH / 24));
  const scale = 1 / k;
  characterConfig.mode = 'sheet';
  characterConfig.scale = scale;
  // Collision body sits at the character's feet (bottom of the frame).
  // The player is anchored at its feet (origin 0.5,1) so the position
  // reaches the wall line and painting interaction stays in range.
  const footH = 10 / scale;
  characterConfig.bodyW = frameW * 0.45;
  characterConfig.bodyH = footH;
  characterConfig.bodyOffsetX = frameW * 0.275;
  characterConfig.bodyOffsetY = frameH - footH;
  return true;
}

function setupCharacter(scene: Phaser.Scene): void {
  if (setupCharacterFrames(scene)) return;
  genCharacters(scene);
  genCharacterAnims(scene);
}

function drawBlossomTree(
  g: Phaser.GameObjects.Graphics,
  canopy: number,
  light: number,
  dark: number
): void {
  const r = (x: number, y: number, w: number, h: number, color: number) => {
    g.fillStyle(color);
    g.fillRect(x, y, w, h);
  };
  // big rounded blossom blob
  r(9, 0, 6, 3, canopy);
  r(6, 2, 12, 4, canopy);
  r(4, 4, 16, 6, canopy);
  r(2, 8, 20, 8, canopy);
  // blossom highlights
  r(7, 5, 2, 2, light);
  r(13, 3, 2, 2, light);
  r(16, 8, 2, 2, light);
  r(9, 12, 2, 2, light);
  r(15, 13, 2, 2, light);
  r(11, 9, 2, 2, light);
  r(18, 12, 2, 2, light);
  r(5, 13, 2, 2, light);
  // blossom shadows
  r(10, 7, 2, 2, dark);
  r(15, 5, 2, 2, dark);
  r(6, 11, 2, 2, dark);
  r(18, 11, 2, 2, dark);
  r(12, 13, 2, 2, dark);
  r(14, 10, 2, 2, dark);
  // terracotta plant pot
  r(3, 16, 18, 2, 0xc97b3a);
  r(4, 18, 16, 2, 0xb5651d);
  r(5, 20, 14, 2, 0xb5651d);
  r(6, 22, 12, 2, 0x9a4f15);
}

function genTiles(scene: Phaser.Scene): void {
  {
    const g = scene.make.graphics({ x: 0, y: 0 });
    g.fillStyle(0xece0c8);
    g.fillRect(0, 0, 16, 16);
    g.fillStyle(0xdccfb2);
    g.fillRect(0, 15, 16, 1);
    g.fillRect(15, 0, 1, 16);
    g.generateTexture('floor_0', 16, 16);
    g.destroy();
  }
  {
    const g = scene.make.graphics({ x: 0, y: 0 });
    g.fillStyle(0xe6d9bd);
    g.fillRect(0, 0, 16, 16);
    g.fillStyle(0xd6c8aa);
    g.fillRect(0, 15, 16, 1);
    g.fillRect(15, 0, 1, 16);
    g.generateTexture('floor_1', 16, 16);
    g.destroy();
  }
  {
    const g = scene.make.graphics({ x: 0, y: 0 });
    g.fillStyle(0xf7e8a8);
    g.fillRect(0, 0, 16, 16);
    g.generateTexture('wall', 16, 16);
    g.destroy();
  }
  {
    const g = scene.make.graphics({ x: 0, y: 0 });
    g.fillStyle(0xa06b3a);
    g.fillRect(1, 5, 14, 4);
    g.fillStyle(0xb8834e);
    g.fillRect(1, 5, 14, 1);
    g.fillStyle(0x7a4e2a);
    g.fillRect(2, 9, 2, 6);
    g.fillRect(12, 9, 2, 6);
    g.generateTexture('bench', 16, 16);
    g.destroy();
  }
  {
    const g = scene.make.graphics({ x: 0, y: 0 });
    g.fillStyle(0xa89878);
    g.fillRect(3, 12, 10, 4);
    g.fillStyle(0xcfc4a8);
    g.fillRect(4, 2, 8, 10);
    g.fillStyle(0xb8ac90);
    g.fillRect(4, 2, 2, 10);
    g.fillStyle(0xd8cdb2);
    g.fillRect(3, 1, 10, 2);
    g.generateTexture('pillar', 16, 16);
    g.destroy();
  }
}

function genTrees(scene: Phaser.Scene): void {
  // Yellow apricot blossom tree (hoa mai)
  {
    const g = scene.make.graphics({ x: 0, y: 0 });
    drawBlossomTree(g, 0xf5d76e, 0xfbeaa0, 0xe0b84a);
    g.generateTexture('tree_apricot', 24, 24);
    g.destroy();
  }
  // Peach blossom tree (hoa đào)
  {
    const g = scene.make.graphics({ x: 0, y: 0 });
    drawBlossomTree(g, 0xf4a9c4, 0xfbcfdd, 0xe57fa0);
    g.generateTexture('tree_peach', 24, 24);
    g.destroy();
  }
}

const ART_PALETTES: Array<Array<number>> = [
  [0xf7b267, 0xf4845f, 0x7a4a8a, 0x2a2a4a], // sunset
  [0x87ceeb, 0x5a7a9a, 0x3a5a3a, 0x8a6a4a], // mountains
  [0x2a6a9a, 0x3a8ac0, 0x6ab0d8, 0xe8f4fa], // waves
  [0x4a8a3a, 0x6ab04a, 0xe85a8a, 0xf4d03f], // flowers
  [0x4a4a5a, 0x6a6a7a, 0x8a8a9a, 0xf4d03f], // city
  [0x1a2a5a, 0x2a3a7a, 0xf4d03f, 0x8a9ac0], // starry
  [0xf0c8a0, 0x5a3a1a, 0x3a6ea5, 0xd8c8a0], // portrait
  [0xe85a5a, 0xf4a460, 0x5a9ad8, 0x5ac08a], // abstract
  [0x8a6a4a, 0xc05a5a, 0x4a6a8a, 0xe8d8b0], // village
  [0xd8a0b8, 0xe8c0d0, 0x6a4a3a, 0x8a5a4a], // blossoms
];

function drawArt(
  g: Phaser.GameObjects.Graphics,
  x: number,
  y: number,
  index: number
): void {
  const p = ART_PALETTES[index % ART_PALETTES.length];
  const r = (rx: number, ry: number, w: number, h: number, color: number) => {
    g.fillStyle(color);
    g.fillRect(x + rx, y + ry, w, h);
  };
  const circle = (cx: number, cy: number, rad: number, color: number) => {
    g.fillStyle(color);
    g.fillCircle(x + cx, y + cy, rad);
  };

  switch (index % 10) {
    case 0: // sunset
      r(0, 0, 18, 5, p[2]);
      r(0, 5, 18, 4, p[0]);
      r(0, 9, 18, 5, p[3]);
      circle(13, 5, 2.5, p[1]);
      break;
    case 1: // mountains
      r(0, 0, 18, 8, p[0]);
      g.fillStyle(p[1]);
      g.fillTriangle(x + 1, y + 12, x + 7, y + 4, x + 12, y + 12);
      g.fillStyle(p[2]);
      g.fillTriangle(x + 8, y + 12, x + 14, y + 5, x + 18, y + 12);
      r(0, 12, 18, 2, p[3]);
      break;
    case 2: // waves
      r(0, 0, 18, 14, p[0]);
      r(0, 5, 18, 3, p[1]);
      r(0, 9, 18, 3, p[2]);
      r(2, 5, 4, 1, p[3]);
      r(10, 9, 4, 1, p[3]);
      break;
    case 3: // flowers
      r(0, 0, 18, 8, p[0]);
      r(0, 8, 18, 6, p[1]);
      circle(4, 4, 1.5, p[2]);
      circle(10, 3, 1.5, p[3]);
      circle(14, 5, 1.5, p[2]);
      r(4, 5, 1, 4, 0x2a5a2a);
      r(10, 4, 1, 4, 0x2a5a2a);
      r(14, 6, 1, 3, 0x2a5a2a);
      break;
    case 4: // city
      r(0, 0, 18, 14, p[0]);
      r(1, 5, 4, 9, p[1]);
      r(6, 2, 5, 12, p[2]);
      r(12, 6, 5, 8, p[1]);
      r(7, 4, 1, 1, p[3]);
      r(9, 4, 1, 1, p[3]);
      r(7, 7, 1, 1, p[3]);
      r(9, 7, 1, 1, p[3]);
      r(2, 7, 1, 1, p[3]);
      r(13, 8, 1, 1, p[3]);
      break;
    case 5: // starry night
      r(0, 0, 18, 14, p[0]);
      r(0, 10, 18, 4, p[1]);
      circle(4, 3, 1, p[2]);
      circle(11, 2, 0.8, p[3]);
      circle(15, 5, 1, p[2]);
      circle(7, 6, 0.8, p[3]);
      circle(2, 8, 0.8, p[2]);
      break;
    case 6: // portrait
      r(0, 0, 18, 14, p[3]);
      r(5, 1, 8, 4, p[1]);
      r(5, 4, 8, 5, p[0]);
      r(6, 6, 1, 1, 0x2a1a0a);
      r(11, 6, 1, 1, 0x2a1a0a);
      r(4, 9, 10, 5, p[2]);
      break;
    case 7: // abstract stripes
      r(0, 0, 18, 14, p[0]);
      g.fillStyle(p[1]);
      g.fillTriangle(x + 0, y + 14, x + 8, y + 0, x + 14, y + 14);
      g.fillStyle(p[2]);
      g.fillTriangle(x + 8, y + 14, x + 14, y + 2, x + 18, y + 10);
      circle(14, 3, 2, p[3]);
      break;
    case 8: // village
      r(0, 0, 18, 9, p[3]);
      r(0, 9, 18, 5, p[0]);
      r(2, 6, 5, 5, p[1]);
      g.fillStyle(p[1]);
      g.fillTriangle(x + 1, y + 6, x + 4.5, y + 2, x + 8, y + 6);
      r(11, 6, 5, 5, p[2]);
      g.fillStyle(p[2]);
      g.fillTriangle(x + 10, y + 6, x + 13.5, y + 2, x + 17, y + 6);
      r(4, 8, 1, 3, 0x3a2a1a);
      r(13, 8, 1, 3, 0x3a2a1a);
      break;
    default: // blossoms
      r(0, 0, 18, 14, p[1]);
      g.lineStyle(1.5, p[2]);
      g.lineBetween(x + 2, y + 13, x + 8, y + 6);
      g.lineBetween(x + 8, y + 6, x + 14, y + 9);
      g.lineBetween(x + 8, y + 6, x + 6, y + 2);
      circle(8, 6, 1.5, p[0]);
      circle(14, 9, 1.5, p[0]);
      circle(6, 2, 1.5, p[0]);
      circle(11, 3, 1.2, p[0]);
      circle(4, 9, 1.2, p[0]);
  }
}

export function makePaintingTexture(
  scene: Phaser.Scene,
  key: string,
  index: number
): void {
  const g = scene.make.graphics({ x: 0, y: 0 });
  g.fillStyle(0x8a6508);
  g.fillRect(0, 0, 24, 20);
  g.fillStyle(0xd4a017);
  g.fillRect(1, 1, 22, 18);
  g.fillStyle(0x3a2a1a);
  g.fillRect(3, 3, 18, 14);
  drawArt(g, 3, 3, index);
  g.generateTexture(key, 24, 20);
  g.destroy();
}

function genDoor(scene: Phaser.Scene): void {
  const g = scene.make.graphics({ x: 0, y: 0 });
  const W = 16, H = 40;
  g.fillStyle(0x5a3a1a);
  g.fillRect(0, 0, 2, H);
  g.generateTexture('door', W, H);
  g.destroy();
}

function genBadge(scene: Phaser.Scene): void {
  // Rendered at 96x96 (8x the 12-unit display size) so it stays crisp when
  // the camera zoom (4) upscales it on screen, instead of a blurry 12x12.
  const g = scene.make.graphics({ x: 0, y: 0 });
  g.fillStyle(0x2e7d32);
  g.fillCircle(48, 48, 48);
  g.fillStyle(0x4caf50);
  g.fillCircle(48, 48, 40);
  g.lineStyle(12, 0xffffff);
  g.lineBetween(28, 48, 44, 68);
  g.lineBetween(44, 68, 68, 32);
  g.generateTexture('seen_badge', 96, 96);
  g.destroy();
}

export function generateAllTextures(scene: Phaser.Scene): void {
  setupCharacter(scene);
  genTiles(scene);
  genTrees(scene);
  genDoor(scene);
  genBadge(scene);
}
