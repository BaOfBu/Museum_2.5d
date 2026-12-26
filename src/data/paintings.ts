// ============================================================================
// PAINTINGS - the only file you need to edit to change the exhibition.
//
// To ADD a painting:
//   1. (optional) drop an image into public/assets/paintings/<id>.png
//      - if no image exists, a generated placeholder is used
//   2. append one entry to the PAINTINGS array below.
//
// The painting is automatically hung on the next free wall slot
// (see src/data/slots.ts). The counter, "seen" badges and the final
// letter all adapt to the list length automatically.
//
// `description` supports simple HTML (<br>, <b>, <i>, <a href>).
// ============================================================================

export interface PaintingData {
  id: string;
  title: string;
  /** File name in public/assets/paintings/ (optional; placeholder if missing) */
  image?: string;
  description: string;
}

export const PAINTINGS: PaintingData[] = [
  {
    id: 'p01',
    title: 'Bức tranh 1',
    image: 'p01.png',
    description: 'Nội dung sẽ được cập nhật sau.',
  },
  {
    id: 'p02',
    title: 'Bức tranh 2',
    image: 'p02.png',
    description: 'Nội dung sẽ được cập nhật sau.',
  },
  {
    id: 'p03',
    title: 'Bức tranh 3',
    image: 'p03.png',
    description: 'Nội dung sẽ được cập nhật sau.',
  },
  {
    id: 'p04',
    title: 'Bức tranh 4',
    image: 'p04.png',
    description: 'Nội dung sẽ được cập nhật sau.',
  },
  {
    id: 'p05',
    title: 'Bức tranh 5',
    image: 'p05.png',
    description: 'Nội dung sẽ được cập nhật sau.',
  },
  {
    id: 'p06',
    title: 'Bức tranh 6',
    image: 'p06.png',
    description: 'Nội dung sẽ được cập nhật sau.',
  },
  {
    id: 'p07',
    title: 'Bức tranh 7',
    image: 'p07.png',
    description: 'Nội dung sẽ được cập nhật sau.',
  },
  {
    id: 'p08',
    title: 'Bức tranh 8',
    image: 'p08.png',
    description: 'Nội dung sẽ được cập nhật sau.',
  },
  {
    id: 'p09',
    title: 'Bức tranh 9',
    image: 'p09.png',
    description: 'Nội dung sẽ được cập nhật sau.',
  },
  {
    id: 'p10',
    title: 'Bức tranh 10',
    image: 'p10.png',
    description: 'Nội dung sẽ được cập nhật sau.',
  },
];
