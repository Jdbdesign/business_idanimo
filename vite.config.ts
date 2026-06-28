import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import path from "path";

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
  server: {
    port: 3000,
  },
  build: {
    rollupOptions: {
      output: {
        // Split heavy visualisation libraries into their own chunks so the
        // main bundle stays lean and they load on demand with the workspace.
        manualChunks: {
          recharts: ["recharts"],
          d3: ["d3-force"],
          react: ["react", "react-dom", "react-router-dom"],
        },
      },
    },
  },
});
