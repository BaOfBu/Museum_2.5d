import { TILE } from './map';

// Wall "slots" where paintings hang. The i-th painting in data/paintings.ts
// is hung on the i-th slot here. Add a painting -> it appears on the next
// free slot automatically. Add a slot here if you run out.
//
// x, y = tile coordinates of the WALL tile the painting is hung on.
// face = which side of the wall faces the room (where the player stands).
//
// 20 slots are defined; 10 paintings are used by default.

export type WallFace = 'N' | 'S' | 'E' | 'W';

export interface Slot {
  x: number;
  y: number;
  face: WallFace;
}

export const SLOTS: Slot[] = [
  // Paintings hang high on the tall top wall (row 1), facing the floor below.
  { x: 2, y: 1, face: 'N' },
  { x: 6, y: 1, face: 'N' },
  { x: 10, y: 1, face: 'N' },
  { x: 16, y: 1, face: 'N' },
  { x: 20, y: 1, face: 'N' },
  { x: 24, y: 1, face: 'N' },
  { x: 28, y: 1, face: 'N' },
  { x: 32, y: 1, face: 'N' },
];

export function slotCenter(slot: Slot): { x: number; y: number } {
  return { x: slot.x * TILE + TILE / 2, y: slot.y * TILE + TILE / 2 };
}
