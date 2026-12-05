import { defineConfig } from "vite";

// Development-only preview config. The website itself stays dependency-free:
// plain HTML/CSS/JS inside src/, deployable to any static host without a build.
export default defineConfig({
  root: "src",
  build: {
    outDir: "../dist",
    emptyOutDir: true,
  },
  server: {
    port: 5173,
    open: false,
  },
});
