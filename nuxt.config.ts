// https://nuxt.com/docs/api/configuration/nuxt-config
import tailwindcss from "@tailwindcss/vite";
export default defineNuxtConfig({
  compatibilityDate: "2025-07-15",
  $development: {
    devtools: { enabled: true },
  },
  $production: {
    devtools: { enabled: false },
  },
  css: ["./app/assets/css/main.css", "~/assets/fonts/font.css"],
  vite: {
    plugins: [tailwindcss()],
  },
});
