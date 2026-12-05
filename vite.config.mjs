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
    // Allow only the Vercel Sandbox preview subdomains (used by v0) in addition
    // to Vite's default localhost names. Host validation stays enabled.
    allowedHosts: [".vercel.run"],
  },
});
