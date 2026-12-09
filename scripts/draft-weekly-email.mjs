// Drafts the weekly deadline email from the site's own listings (src/lib/weeklyEmail.ts).
// It only writes a draft: a person reads it and says yes before anything is sent in Buttondown.
//
//   npm run weekly-email                      today (UK), printed and saved to drafts/
//   npm run weekly-email -- 2026-12-13        as if it were that day
//   npm run weekly-email -- --out <file.md>   save somewhere else
//   npm run weekly-email -- --skip id1,id2    leave out listings whose official page disagrees
//
// Uses Vite to load the site's TypeScript, so the email uses exactly the site's rules.
import { mkdirSync, writeFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { createServer } from "vite";

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const args = process.argv.slice(2);
const outAt = args.indexOf("--out");
const out = outAt >= 0 ? args[outAt + 1] : null;
const skipAt = args.indexOf("--skip");
const skip = new Set(skipAt >= 0 ? args[skipAt + 1].split(",").map((id) => id.trim()) : []);
const day = args.find((arg) => /^\d{4}-\d{2}-\d{2}$/.test(arg));
const ukToday = new Intl.DateTimeFormat("en-CA", { timeZone: "Europe/London" }).format(new Date());
const today = day ?? ukToday;

const server = await createServer({ root, configFile: false, logLevel: "error", appType: "custom", server: { middlewareMode: true, hmr: false } });
try {
  const { opportunities } = await server.ssrLoadModule("/src/data/opportunities.ts");
  const { availableInLondon, withEffectiveStatus } = await server.ssrLoadModule("/src/lib/opportunities.ts");
  const { weeklyEmail } = await server.ssrLoadModule("/src/lib/weeklyEmail.ts");
  const live = withEffectiveStatus(opportunities.filter(availableInLondon), today).filter((item) => !skip.has(item.id));
  const email = weeklyEmail(live, today);
  const text = `Subject: ${email.subject}\n\n${email.body}`;
  const file = out ?? path.join(root, "drafts", `weekly-email-${today}.md`);
  mkdirSync(path.dirname(file), { recursive: true });
  writeFileSync(file, text);
  // The designed version, to paste into Buttondown's HTML editor (and to preview in a browser).
  // Buttondown: switch the draft to Markdown mode and paste this file's single line as the body.
  // (One line, so Markdown treats it all as one HTML block.)
  const oneLine = email.html
    .replace(/<!--.*?-->/g, "")
    .split("\n")
    .map((l) => l.trim())
    .filter(Boolean)
    .map((l) => (l.endsWith(">") ? l : `${l} `))
    .join("");
  writeFileSync(file.replace(/\.md$/, "") + ".html", oneLine);
  console.log(text);
  console.log(`\n(${JSON.stringify(email.counts)}; saved to ${file})`);
} finally {
  await server.close();
}
