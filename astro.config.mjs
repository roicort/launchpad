// @ts-check

import mdx from "@astrojs/mdx";
import sitemap from "@astrojs/sitemap";
import pagefind from "astro-pagefind";
import { defineConfig, fontProviders } from "astro/config";

import tailwindcss from "@tailwindcss/vite";

import icon from "astro-icon";

// https://astro.build/config
export default defineConfig({
  site: "https://roicort.github.io",
  base: "/launchpad",
  integrations: [mdx(), sitemap(), pagefind(), icon()],
  compressHTML: true,
  vite: {
    plugins: [tailwindcss()],
    build: {
      cssTarget: ["chrome111", "edge111", "firefox114", "safari16.4", "ios16.4"],
    },
  },
  fonts: [{
    provider: fontProviders.fontsource(),
    name: "Space Grotesk",
    cssVariable: "--font-main",
  }],
});