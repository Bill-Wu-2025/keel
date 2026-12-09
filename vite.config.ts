import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

export default defineConfig({
  // Relative assets also work when the static site is hosted under a subdirectory.
  base: "./",
  // Keel needs no programmatic connections. Avoid the preload fetch fallback.
  build: { modulePreload: false },
  plugins: [react(), tailwindcss()],
});
