// Thumbnail video sebagai URL file statis (public/thumbs/), BUKAN data URI:
// base64-nya hidup di scripts/ dan digenerate saat prebuild
// (scripts/generate-assets.mjs) supaya bundle awal ringan di HP lemah.
const base = import.meta.env.BASE_URL;

export const thumbSelfForge = `${base}thumbs/thumbSelfForge.jpg`;
export const thumbTed = `${base}thumbs/thumbTed.jpg`;
export const thumbChris = `${base}thumbs/thumbChris.jpg`;
export const thumbClassy = `${base}thumbs/thumbClassy.jpg`;
export const thumbStanton = `${base}thumbs/thumbStanton.jpg`;
export const thumbSinek = `${base}thumbs/thumbSinek.jpg`;
export const thumbPhillips = `${base}thumbs/thumbPhillips.jpg`;
export const thumbCuddy = `${base}thumbs/thumbCuddy.jpg`;
export const thumbHeadlee = `${base}thumbs/thumbHeadlee.jpg`;
export const thumbRobinson = `${base}thumbs/thumbRobinson.jpg`;
