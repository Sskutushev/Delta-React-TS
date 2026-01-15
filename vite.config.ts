import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import path from "path";

export default defineConfig({
  plugins: [react()],
  base: '/Delta-React-TS/', // Base path for GitHub Pages deployment
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
      "@/components": path.resolve(__dirname, "./src/components"),
      "@/types": path.resolve(__dirname, "./src/types"),
      "@/utils": path.resolve(__dirname, "./src/utils"),
      "@/data": path.resolve(__dirname, "./src/data"),
    },
  },
  server: {
    port: 3000,
    open: true,
  },
  build: {
    outDir: 'docs', // Output to 'docs' folder for GitHub Pages
    emptyOutDir: true, // Clear the output directory before building
  }
});