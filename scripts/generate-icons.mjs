// Membuat ikon PWA Bicara (PNG 192/512/maskable/apple-touch) dari kode,
// supaya repository hanya berisi file teks dan ikon selalu dibuat ulang
// otomatis saat `npm run dev` / `npm run build` (lihat script predev/prebuild).
import { deflateSync } from "node:zlib";
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const outDir = join(dirname(fileURLToPath(import.meta.url)), "..", "public", "icons");
mkdirSync(outDir, { recursive: true });

const GREEN = [0x58, 0xcc, 0x02];
const DARK = [0x2e, 0x7d, 0x01];
const WHITE = [0xff, 0xff, 0xff];

// Huruf "B" 5x7 untuk tengah ikon.
const B = [
  "####.",
  "#...#",
  "#...#",
  "####.",
  "#...#",
  "#...#",
  "####.",
];

function drawIcon(size, paddingRatio) {
  const px = new Uint8Array(size * size * 3);
  const set = (x, y, [r, g, b]) => {
    if (x < 0 || y < 0 || x >= size || y >= size) return;
    const i = (y * size + x) * 3;
    px[i] = r; px[i + 1] = g; px[i + 2] = b;
  };
  // Latar hijau penuh (aman untuk maskable).
  for (let y = 0; y < size; y++)
    for (let x = 0; x < size; x++) set(x, y, GREEN);

  // Gelembung bicara putih membulat.
  const pad = Math.round(size * paddingRatio);
  const x0 = pad, x1 = size - pad, y0 = pad, y1 = size - Math.round(pad * 1.25);
  const radius = Math.round(size * 0.14);
  for (let y = y0; y < y1; y++) {
    for (let x = x0; x < x1; x++) {
      const cx = Math.max(x0 + radius, Math.min(x, x1 - radius));
      const cy = Math.max(y0 + radius, Math.min(y, y1 - radius));
      if ((x - cx) ** 2 + (y - cy) ** 2 <= radius * radius) set(x, y, WHITE);
    }
  }
  // Ekor gelembung di kiri bawah.
  const tailX = x0 + Math.round(size * 0.14);
  for (let y = y1; y < y1 + Math.round(size * 0.13); y++) {
    const t = (y - y1) / (size * 0.13);
    const width = Math.round(size * 0.16 * (1 - t));
    for (let x = tailX; x < tailX + width; x++) set(x, y, WHITE);
  }
  // Huruf B hijau tua di tengah gelembung.
  const cell = Math.floor((x1 - x0) * 0.11);
  const bw = cell * 5, bh = cell * 7;
  const bx = Math.round((x0 + x1 - bw) / 2);
  const by = Math.round((y0 + y1 - bh) / 2);
  B.forEach((row, ry) => {
    [...row].forEach((ch, rx) => {
      if (ch !== "#") return;
      for (let dy = 0; dy < cell; dy++)
        for (let dx = 0; dx < cell; dx++)
          set(bx + rx * cell + dx, by + ry * cell + dy, DARK);
    });
  });
  return px;
}

const crcTable = Array.from({ length: 256 }, (_, n) => {
  let c = n;
  for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
  return c >>> 0;
});
function crc32(buf) {
  let c = 0xffffffff;
  for (const byte of buf) c = crcTable[(c ^ byte) & 0xff] ^ (c >>> 8);
  return (c ^ 0xffffffff) >>> 0;
}
function chunk(type, data) {
  const len = Buffer.alloc(4); len.writeUInt32BE(data.length);
  const body = Buffer.concat([Buffer.from(type, "ascii"), data]);
  const crc = Buffer.alloc(4); crc.writeUInt32BE(crc32(body));
  return Buffer.concat([len, body, crc]);
}
function encodePng(size, rgb) {
  const raw = Buffer.alloc(size * (1 + size * 3));
  for (let y = 0; y < size; y++) {
    raw[y * (1 + size * 3)] = 0; // filter: none
    Buffer.from(rgb.buffer, y * size * 3, size * 3).copy(raw, y * (1 + size * 3) + 1);
  }
  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(size, 0); ihdr.writeUInt32BE(size, 4);
  ihdr[8] = 8; ihdr[9] = 2; // 8-bit RGB
  return Buffer.concat([
    Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]),
    chunk("IHDR", ihdr),
    chunk("IDAT", deflateSync(raw, { level: 9 })),
    chunk("IEND", Buffer.alloc(0)),
  ]);
}

const icons = [
  ["icon-192.png", 192, 0.16],
  ["icon-512.png", 512, 0.16],
  ["icon-maskable-512.png", 512, 0.24],
  ["apple-touch-icon.png", 180, 0.16],
];
for (const [name, size, pad] of icons) {
  writeFileSync(join(outDir, name), encodePng(size, drawIcon(size, pad)));
  console.log(`ikon dibuat: public/icons/${name} (${size}x${size})`);
}
