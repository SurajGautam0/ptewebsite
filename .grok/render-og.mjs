import { chromium } from "playwright";
import { writeFileSync } from "node:fs";
import { createServer } from "node:http";
import { readFileSync } from "node:fs";
import { extname } from "node:path";

const html = readFileSync("/workspace/.grok/og-card.html");
const server = createServer((req, res) => {
  res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
  res.end(html);
});

await new Promise((resolve) => server.listen(8765, "127.0.0.1", resolve));

const browser = await chromium.launch({ args: ["--disable-web-security"] });
const page = await browser.newPage({
  viewport: { width: 1200, height: 630 },
  deviceScaleFactor: 2,
});
await page.goto("http://127.0.0.1:8765/og-card.html", { waitUntil: "networkidle" });
await page.evaluate(() => document.fonts.ready);
await page.waitForTimeout(400);
const buf = await page.screenshot({ type: "png", clip: { x: 0, y: 0, width: 1200, height: 630 } });
writeFileSync("/workspace/.grok/og-raw.png", buf);
await browser.close();
server.close();
console.log("wrote /workspace/.grok/og-raw.png", buf.length);
