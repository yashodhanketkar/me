import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import path from "node:path";
import { defineConfig, type Plugin } from "vite";
import Sitemap from "vite-plugin-sitemap";

const publicRoutes = ["/", "/projects", "/research", "/resume"];

const siteMap = (): Plugin =>
  Sitemap({
    hostname: "https://yashodhanketkar.com",
    dynamicRoutes: publicRoutes,
    generateRobotsTxt: true,
    outDir: "public",
  });

const apiInjector = (): Plugin => {
  let apiOrigin = "";

  return {
    name: "api-preconnect-injector",
    configResolved: (config) => {
      const rawUrl = config.env.VITE_API;
      if (rawUrl) {
        try {
          apiOrigin = new URL(rawUrl).origin;
        } catch {
          console.warn(`[apiInjector] Invalid URL in VITE_API: ${rawUrl}`);
        }
      }
    },
    transformIndexHtml: () => {
      if (!apiOrigin) return [];

      return [
        {
          tag: "link",
          attrs: {
            rel: "preconnect",
            href: apiOrigin,
            crossorigin: true,
          },
          injectTo: "head-prepend",
        },
      ];
    },
  };
};

export default defineConfig({
  plugins: [react(), tailwindcss(), siteMap(), apiInjector()],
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
