// Builds a single self-contained index.html (React + CSS + questions inlined).
import { build } from "esbuild";
import { readFileSync, writeFileSync } from "fs";
const { version } = JSON.parse(readFileSync("package.json", "utf8"));
await build({ entryPoints: ["src/App.jsx"], bundle: true, minify: true, format: "iife", jsx: "automatic",
  define: { "process.env.NODE_ENV": '"production"', __APP_VERSION__: JSON.stringify(version) }, outfile: "dist/app.js" });
const js = readFileSync("dist/app.js", "utf8").replace(/<\/script/g, "<\\/script");
const css = readFileSync("src/styles.css", "utf8");
writeFileSync("index.html", `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="version" content="${version}">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Source+Serif+4:wght@600&family=Noto+Sans+Arabic:wght@400;600&display=swap" rel="stylesheet">
<title>Technical Assessment | Assistant Technical Support Specialist</title>
<style>${css}</style>
</head>
<body>
<div id="root"></div>
<script>${js}</script>
</body>
</html>`);
console.log(`Built index.html (v${version})`);
