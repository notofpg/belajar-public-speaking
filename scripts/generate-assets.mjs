// Membuat file gambar karakter + thumbnail video dari data URI teks
// di scripts/characters-data.mjs & scripts/video-thumbs.mjs, supaya
// repository hanya berisi teks tetapi bundle JS awal tidak memuat
// ±800KB base64. Hasilnya public/characters/*.webp dan
// public/thumbs/*.jpg (gitignored, dibuat ulang saat predev/prebuild,
// sama seperti ikon PWA). client/src/characters-data.ts dan
// video-thumbs.ts hanya berisi URL ringan ke file-file ini.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import * as characters from "./characters-data.mjs";
import * as thumbs from "./video-thumbs.mjs";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");

function tulis(modul, dir, ext) {
  const outDir = join(root, "public", dir);
  mkdirSync(outDir, { recursive: true });
  let n = 0;
  for (const [nama, dataUri] of Object.entries(modul)) {
    const m = /^data:image\/[a-z]+;base64,(.*)$/s.exec(dataUri);
    if (!m) throw new Error(`Data URI tidak dikenal: ${nama}`);
    writeFileSync(join(outDir, `${nama}.${ext}`), Buffer.from(m[1], "base64"));
    n++;
  }
  console.log(`aset dibuat: public/${dir}/ (${n} file .${ext})`);
}

tulis(characters, "characters", "webp");
tulis(thumbs, "thumbs", "jpg");
