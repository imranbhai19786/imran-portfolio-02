import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

const pages = ["index", "about", "services", "work", "reviews", "contact"];

export default defineConfig({
  base: "./", // works in any folder, for example GitHub Pages
  plugins: [react()],
  build: {
    target: "es2022",
    assetsDir: "build", // public/assets already holds the pictures
    manifest: true,
    cssMinify: false, // the minifier rewrites the glass effect and changes how it looks
    chunkSizeWarningLimit: 900, // Three.js is one big file
    rollupOptions: { input: Object.fromEntries(pages.map((p) => [p, `${p}.html`])) },
  },
});
