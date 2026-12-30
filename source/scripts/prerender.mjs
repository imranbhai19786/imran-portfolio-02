// Puts the finished HTML of every React page into dist, so visitors and Google see the text before JavaScript loads.
import fs from "node:fs";
import { createServer } from "vite";
import { createElement } from "react";
import { renderToString } from "react-dom/server";

const PAGES = { index: "Home", about: "About", services: "Services", work: "Work", reviews: "Reviews", contact: "Contact" };
const manifest = JSON.parse(fs.readFileSync("dist/.vite/manifest.json", "utf8"));
const vite = await createServer({ server: { middlewareMode: true, ws: false }, appType: "custom", logLevel: "error" });

/** The 3D scripts load after React starts; naming them here lets the browser fetch them early. */
function early(key, found = new Set()) {
  const chunk = manifest[key];
  if (!chunk || found.has(chunk.file)) return found;
  found.add(chunk.file);
  chunk.imports?.forEach((k) => early(k, found));
  return found;
}

for (const [file, name] of Object.entries(PAGES)) {
  const { default: Page } = await vite.ssrLoadModule(`/src/pages/${name}.jsx`);
  const html = renderToString(createElement(Page));
  const start = `src/scripts/start-${file === "index" ? "home" : "page"}.js`;
  const path = `dist/${file}.html`;
  let page = fs.readFileSync(path, "utf8");
  const links = [...early(start)].filter((f) => !page.includes(f)).map((f) => `  <link rel="modulepreload" crossorigin href="./${f}">\n`).join("");
  page = page.replace("</head>", () => `${links}</head>`).replace('<div id="root"></div>', () => `<div id="root">${html}</div>`);
  fs.writeFileSync(path, page);
  console.log(`${path}  ${(page.length / 1024).toFixed(0)} KB`);
}
await vite.close();
fs.rmSync("dist/.vite", { recursive: true });
