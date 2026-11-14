const { chromium } = require("C:/Users/dell/AppData/Roaming/npm/node_modules/omniroute/node_modules/playwright");
const EXE = "C:/Users/dell/AppData/Local/ms-playwright/chromium_headless_shell-1208/chrome-headless-shell-win64/chrome-headless-shell.exe";

(async () => {
  const browser = await chromium.launch({ executablePath: EXE });
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const page = await ctx.newPage();
  await page.goto("http://localhost:3000/", { waitUntil: "networkidle" });
  await page.waitForTimeout(2500);

  // Is the decoded image actually opaque? Draw it to a canvas and sample.
  const sample = await page.evaluate(async () => {
    const img = document.querySelector("#home img");
    if (!img) return "no img";
    const c = document.createElement("canvas");
    c.width = 393; c.height = 393;
    const g = c.getContext("2d");
    try {
      g.drawImage(img, 0, 0, 393, 393);
    } catch (e) {
      return "drawImage failed (CORS/tainted): " + e.message;
    }
    const pts = [[10,10],[196,196],[380,380],[196,40],[40,196]];
    const out = {};
    for (const [x,y] of pts) {
      const d = g.getImageData(x, y, 1, 1).data;
      out[`${x},${y}`] = `rgba(${d[0]},${d[1]},${d[2]},${(d[3]/255).toFixed(2)})`;
    }
    return out;
  });

  console.log("=== sampled image pixels (is the photo actually painted?) ===");
  console.log(sample);

  const card = await page.$("#home .hero-tilt");
  await card.screenshot({ path: ".tmp-card-only.png" });
  console.log("\ncard screenshot -> .tmp-card-only.png");

  await page.screenshot({ path: ".tmp-hero-full.png" });
  console.log("full hero screenshot -> .tmp-hero-full.png");

  await browser.close();
})();
