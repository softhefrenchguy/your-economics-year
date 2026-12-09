import { copyFileSync, mkdirSync } from "node:fs";
import { resolve } from "node:path";
import { defineConfig, type Plugin } from "vitest/config";
import react from "@vitejs/plugin-react";

// Every page has its own address (src/lib/links.ts). GitHub Pages only serves files that exist,
// so after the build a copy of index.html goes into a folder for each page, and into 404.html so
// an address that doesn't exist still opens the site (which then shows the home page).
// Keep this list in step with pagePaths in src/lib/links.ts.
// "opportunities", "your-year" and "read" are the old addresses (before 9 Dec 2026), kept so old links
// still load and get sent to Explore and My plan.
const pageFolders = ["start", "explore", "my-plan", "teachers", "about", "privacy", "contact", "opportunities", "your-year", "read"];
function pageCopies(): Plugin {
  return {
    name: "page-copies",
    apply: "build",
    closeBundle() {
      const dist = resolve(import.meta.dirname, "dist");
      const index = resolve(dist, "index.html");
      for (const folder of pageFolders) {
        mkdirSync(resolve(dist, folder), { recursive: true });
        copyFileSync(index, resolve(dist, folder, "index.html"));
      }
      copyFileSync(index, resolve(dist, "404.html"));
    },
  };
}

export default defineConfig({
  // Served from the root of youreconomicsyear.com (GitHub Pages custom domain; public/CNAME).
  base: "/",
  plugins: [react(), pageCopies()],
  test: { environment: "node", include: ["src/**/*.test.ts", "scripts/**/*.test.mjs"] },
});
