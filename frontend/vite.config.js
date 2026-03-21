import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  css: {
    postcss: "./postcss.config.js", // make sure this exists
  },
  build: {
    rollupOptions: {
      // ignore vite internal JS
      external: ["vite/modulepreload-polyfill.js"],
    },
  },
});
