import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

// Bicara versi standalone: satu halaman (SPA) tanpa server sendiri.
// Untuk GitHub Pages di subpath repository (mis. username.github.io/bicara/),
// build dengan: npm run build -- --base=/bicara/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: [
      // Runtime Muse diganti shim lokal; file UI Space tidak diubah.
      { find: "@hatch/space-sdk/client", replacement: new URL("./client/src/space-sdk-client.tsx", import.meta.url).pathname },
      { find: "@hatch/space-sdk/fields", replacement: new URL("./client/src/space-sdk-fields.ts", import.meta.url).pathname },
    ],
  },
  build: {
    outDir: "dist",
    sourcemap: false,
  },
  preview: {
    port: 4173,
  },
});
