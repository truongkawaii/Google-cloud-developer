import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// base = '/Google-cloud-developer/' khi build (cho GitHub Pages project site);
// '/' khi chạy dev local.
export default defineConfig(({ command }) => ({
  base: command === "build" ? "/Google-cloud-developer/" : "/",
  plugins: [react()],
  server: { port: 5173, open: true },
}));
