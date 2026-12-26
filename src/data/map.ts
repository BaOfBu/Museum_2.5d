export const TILE = 16;

// Legend:
//   #  wall (solid)
//   .  floor
//   A  apricot blossom tree - yellow (solid)
//   D  peach blossom tree - pink (solid)
export const MAP: string[] = [
  '########################################',
  '########################################',
  '########################################',
  '#......................................#',
  '#...............A......D...............#',
  '#..................DA..................#',
  '#...............D......A...............#',
  '#......................................#',
  '#......................................#',
  '########################################',
];

export const MAP_W = MAP[0].length;
export const MAP_H = MAP.length;

export function tileAt(tx: number, ty: number): string {
  if (ty < 0 || ty >= MAP_H || tx < 0 || tx >= MAP_W) return '#';
  return MAP[ty][tx];
}

export function isSolidChar(c: string): boolean {
  return c === '#' || c === 'A' || c === 'D';
}

export const PLAYER_START = { x: 1.5 * TILE, y: 5 * TILE };
