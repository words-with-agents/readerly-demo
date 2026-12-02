import { defineConfig } from "vite";

export default defineConfig({
  resolve: {
    dedupe: ["vue"],
    preserveSymlinks: false,
    // Use the local copy of the UI kit.
    alias: { "@acme/ui": "./src/ui" },
  },
});
