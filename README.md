# Phòng Trưng Bày (Museum 2.5D)

A small Stardew-Valley-style 2.5D web game: pick a character, walk around a
museum, and view every painting. Once all paintings are seen, a letter appears:
**"Bạn đã sẵn sàng cho Chiến dịch xuân tình nguyện 2027 hay chưa?"**

Built with [Phaser 3](https://phaser.io/) + Vite + TypeScript. No backend —
progress is stored in `localStorage`.

## Run

```bash
npm install
npm run dev
```

## Build (static output in `dist/`)

```bash
npm run build
npm run preview   # test the production build locally
```

Deploy `dist/` to any static host (GitHub Pages, Netlify, Vercel). The build
uses relative paths (`base: './'`), so it works on sub-paths too.

## How to add a painting (2 steps)

1. (Optional) put an image at `public/assets/paintings/<id>.png`.
   If the file is missing, a generated placeholder is used instead.
2. Append one entry to `src/data/paintings.ts`:

```ts
{
  id: 'p11',
  title: 'Bức tranh 11',
  image: 'p11.png',
  description: 'Nội dung sẽ được cập nhật sau.',
},
```

That's it. The painting is automatically hung on the next free wall slot
(see `src/data/slots.ts`), and the counter, "seen" badges and the final
letter all adapt to the list length.

20 wall slots are defined; if you add more than 20 paintings, add a slot to
`SLOTS` in `src/data/slots.ts` (tile coordinates of a wall tile + which face
of the wall the room is on).

## How to change the letter

The letter text lives in `index.html` (`#letter-modal`).

## Controls

- **Desktop:** WASD / arrow keys to move, **E** or **Space** to view the
  painting you're standing in front of (or click/tap it). **Esc** closes
  popups.
- **Mobile:** on-screen joystick to move, tap a painting to view it.

## Replacing placeholder art

All art is generated in code (`src/game/textures.ts`) so the project runs
with zero binary assets. To use real art:

- **Paintings:** drop files into `public/assets/paintings/` matching the
  `image` field in `src/data/paintings.ts` (any size; displayed in a 24x20
  frame).
- **Characters / tiles / furniture:** replace the generated textures in
  `src/game/textures.ts` with `this.load.image(...)` calls in `BootScene`
  using the same texture keys (`char_boy_down_0`, `wall`, `floor_0`, ...).

Free asset packs you can use (check each pack's license): Kenney.nl
(CC0), OpenGameArt.org (various CC licenses).
