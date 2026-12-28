import { defineConfig, type Plugin } from "vite";
import react from "@vitejs/plugin-react";
import path from "path";

/**
 * En développement, la racine redirige vers l'entrée source `app.html`.
 * Le fichier `index.html` à la racine sert de page d'aiguillage vers le
 * build statique (`dist/index.html`).
 */
function devEntryRedirect(): Plugin {
  return {
    name: "dev-entry-redirect",
    apply: "serve",
    configureServer(server) {
      server.middlewares.use((req, res, next) => {
        const url = req.url?.split("?")[0];
        if (url === "/" || url === "/index.html") {
          res.statusCode = 302;
          res.setHeader("Location", "/app.html");
          res.end();
          return;
        }
        next();
      });
    },
  };
}

// https://vitejs.dev/config/
export default defineConfig({
  base: "./",
  publicDir: false,
  plugins: [react(), devEntryRedirect()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
  build: {
    assetsInlineLimit: 100_000_000,
    rollupOptions: {
      input: path.resolve(__dirname, "app.html"),
    },
  },
});
