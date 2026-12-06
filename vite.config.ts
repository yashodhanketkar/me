import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import path from "node:path";
import { defineConfig } from "vite";

export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: { alias: { "@": path.resolve(import.meta.dirname, "./src/") } },
  build: {
    rolldownOptions: {
      output: {
        codeSplitting: {
          groups: [
            {
              name: "firebase",
              test: /node_modules[\\/]firebase/,
            },
            {
              name: "vendor",
              test: /node_modules[\\/](react|react-dom|react-router-dom|@reduxjs\/toolkit|react-redux)/,
            },
          ],
        },
      },
    },
  },
});
