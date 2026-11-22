import { defineConfig } from "vite";
import handlebars from "vite-plugin-handlebars";

export default defineConfig({
  plugins: [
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
