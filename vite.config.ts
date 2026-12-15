import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

// Bicara versi standalone: satu halaman (SPA) tanpa server sendiri.
// Untuk GitHub Pages di subpath repository (mis. username.github.io/bicara/),
// build dengan: npm run build -- --base=/bicara/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  build: {
    outDir: "dist",
    sourcemap: false,
  },
  preview: {
    port: 4173,
  },
});
