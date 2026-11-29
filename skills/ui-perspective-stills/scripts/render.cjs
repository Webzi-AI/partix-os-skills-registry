#!/usr/bin/env node
// Drives the stage (index.html in the current folder) in headless Chrome and saves stills: each
// one calls window.stillAt(n) and waits for the page to paint before the screenshot.
//
//   node scripts/render.cjs stills 1,2,3       PNG of STILLS[n - 1]   → out/still-<n>.png
//
// Environment:
//   SIZE=1920x1080   CSS pixels of the frame
//   SCALE=1          device pixel ratio (2 → 3840×2160)
//   CHROME=…         path to a Chrome or Chromium build (default: the installed Google Chrome)
const { chromium } = require("playwright-core");
const fs = require("fs");
const path = require("path");

const [width, height] = (process.env.SIZE || "1920x1080").split("x").map(Number);
const settings = {
  width, height,
  scale: Number(process.env.SCALE || 1),
  chrome: process.env.CHROME || "",
};

class Stage {
  async open() {
    this.browser = await chromium.launch({
      ...(settings.chrome ? { executablePath: settings.chrome } : { channel: "chrome" }),
      // The stage is a local page that reads its own capture/, scripts/ and fonts from disk.
      args: ["--allow-file-access-from-files", "--force-color-profile=srgb"],
    });
    this.page = await this.browser.newPage({ viewport: { width: settings.width, height: settings.height }, deviceScaleFactor: settings.scale });
    const problems = [];
    this.page.on("pageerror", (err) => problems.push(err.message));
    await this.page.goto("file://" + path.resolve("index.html"));
    await this.page.waitForFunction(() => typeof window.stillAt === "function" && document.fonts.status === "loaded");
    if (problems.length) throw new Error("the stage threw: " + problems.join(" | "));
    return this;
  }
  async snap(n) {
    await this.page.evaluate((value) => window.stillAt(value), n);
    await this.page.evaluate(() => new Promise((done) => requestAnimationFrame(() => done())));
    return this.page.screenshot({ type: "png" });
  }
  close() { return this.browser.close(); }
}

async function main() {
  const [command, list] = process.argv.slice(2);
  if (command !== "stills" || !list) {
    console.log("usage: node scripts/render.cjs stills <n,…>");
    process.exit(1);
  }
  fs.mkdirSync("out", { recursive: true });
  const stage = await new Stage().open();
  try {
    for (const value of list.split(",").map(Number)) {
      const file = `out/still-${value}.png`;
      fs.writeFileSync(file, await stage.snap(value));
      console.log(file);
    }
  } finally {
    await stage.close();
  }
}

main().catch((err) => { console.error(err.message); process.exit(1); });
