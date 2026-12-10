import { resolve } from "node:path";
import { defineConfig } from "vite";
import handlebars from "vite-plugin-handlebars";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  build: {
    rollupOptions: {
      input: {
        main: resolve(import.meta.dirname, "index.html"),
        about: resolve(import.meta.dirname, "pages/about.html"),
        howItWorks: resolve(import.meta.dirname, "pages/how-it-works.html"),
        privacyPolicy: resolve(
          import.meta.dirname,
          "pages/privacy-policy.html",
        ),
        contact: resolve(import.meta.dirname, "pages/contact.html"),
        notFound: resolve(import.meta.dirname, "404.html"),
      },
    },
  },

  plugins: [
    tailwindcss(),

    handlebars({
      partialDirectory: "./src/partials",

      context: {
        logo: "/src/assets/icons/logo.png",
        sunIcon: "/src/assets/icons/sun.svg",
        moonIcon: "/src/assets/icons/moon.svg",
        menuIcon: "/src/assets/icons/menu.svg",
      },
    }),
  ],
});
