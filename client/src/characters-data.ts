// Gambar karakter sebagai URL file statis (public/characters/), BUKAN data URI:
// base64-nya hidup di scripts/ dan digenerate saat prebuild
// (scripts/generate-assets.mjs) supaya bundle awal ringan di HP lemah.
const base = import.meta.env.BASE_URL;

export const biboImg = `${base}characters/biboImg.webp`;
export const kamuImg = `${base}characters/kamuImg.webp`;
export const larasImg = `${base}characters/larasImg.webp`;
export const rakaImg = `${base}characters/rakaImg.webp`;
export const rakaTenangImg = `${base}characters/rakaTenangImg.webp`;
export const rakaGrogiImg = `${base}characters/rakaGrogiImg.webp`;
export const rakaGrogiBangetImg = `${base}characters/rakaGrogiBangetImg.webp`;
export const tiniImg = `${base}characters/tiniImg.webp`;
export const sintaImg = `${base}characters/sintaImg.webp`;
export const nadiaImg = `${base}characters/nadiaImg.webp`;
export const dediImg = `${base}characters/dediImg.webp`;
export const qoriImg = `${base}characters/qoriImg.webp`;
export const sakaImg = `${base}characters/sakaImg.webp`;
