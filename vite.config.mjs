import { resolve } from "node:path";
import { defineConfig } from "vite";
import handlebars from "vite-plugin-handlebars";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  input: {
    main: resolve(import.meta.dirname, "index.html"),
    about: resolve(import.meta.dirname, "pages/about.html"),
  },

  plugins: [
    tailwindcss(),

    handlebars({
      partialDirectory: "./src/partials",

      context: {
        logo: "/src/assets/icons/logo.png",
        sunIcon: "/src/assets/icons/sun.svg",
        moonIcon: "/src/assets/icons/moon.svg",
      },
    }),
  ],
});
