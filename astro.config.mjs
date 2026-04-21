// @ts-check
import { defineConfig } from "astro/config";
import tailwindcss from "@tailwindcss/vite";

import mdx from "@astrojs/mdx";

import react from "@astrojs/react";
import sitemap from "@astrojs/sitemap";

import cloudflare from "@astrojs/cloudflare";

// https://astro.build/config
export default defineConfig({
  site: "https://astrotips.com",

  vite: {
    plugins: [tailwindcss()],
  },

  integrations: [
    mdx({
      // Añadimos la configuración de Shiki aquí
      shikiConfig: {
        theme: "dracula", // Puedes usar 'github-dark', 'nord', etc.
        wrap: true, // Para que el código largo no se salga de la pantalla
      },
    }),
    react(),
    sitemap(),
  ],

  adapter: cloudflare(),
});