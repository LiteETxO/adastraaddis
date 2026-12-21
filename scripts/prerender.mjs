// Prerender the home page into dist/index.html so the first paint and crawlers
// get the full markup; the client then hydrates. Also writes 404.html.
import { readFileSync, writeFileSync, copyFileSync, rmSync } from "node:fs";
import { execSync } from "node:child_process";

execSync("vite build --ssr src/entry-server.tsx --outDir dist-ssr", { stdio: "inherit" });
const { render } = await import("../dist-ssr/entry-server.js");
const html = readFileSync("dist/index.html", "utf8").replace("<!--app-html-->", render());
writeFileSync("dist/index.html", html);
copyFileSync("dist/index.html", "dist/404.html");
rmSync("dist-ssr", { recursive: true, force: true });
console.log("prerendered dist/index.html");
