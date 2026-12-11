import { defineConfig } from "vite";

export default defineConfig({
  // Site files live at the project root; build them into dist/ unchanged.
  root: ".",
  // js/ and lang/ are plain scripts loaded without type="module",
  // so Vite would drop them - copy them verbatim into dist/ instead.
  publicDir: "static",
  build: {
    outDir: "dist",
    rollupOptions: {
      input: {
        index: "index.html",
        works: "works.html",
        services: "services.html"
      }
    }
  }
});
