import tailwindcss from "@tailwindcss/vite";
import fs from "fs";
import path from "path";
import { defineConfig } from "vite";
import htmlInject from "vite-plugin-html-inject";

function getHtmlEntries() {
  const pagesDir = path.resolve(__dirname, "");
  const entries = {};
  const files = fs.readdirSync(pagesDir);
  const htmlFiles = files.filter((file) => file.endsWith(".html"));
  htmlFiles.forEach((file) => {
    const name = path.basename(file, ".html");
    entries[name] = path.resolve(pagesDir, file);
  });

  return entries;
}

export default defineConfig({
  plugins: [tailwindcss(), htmlInject()],
  build: {
    rollupOptions: {
      input: getHtmlEntries(),
    },
  },
});
