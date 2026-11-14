const { chromium } = require("C:/Users/dell/AppData/Roaming/npm/node_modules/omniroute/node_modules/playwright");
const EXE = "C:/Users/dell/AppData/Local/ms-playwright/chromium_headless_shell-1208/chrome-headless-shell-win64/chrome-headless-shell.exe";

const WIDTHS = [390, 768, 1440];

(async () => {
  const browser = await chromium.launch({ executablePath: EXE });
  const errs = [];

  for (const width of WIDTHS) {
    const page = await browser.newPage({ viewport: { width, height: 900 } });
    page.on("console", (m) => m.type() === "error" && errs.push(`[${width}] ${m.text()}`));
    page.on("pageerror", (e) => errs.push(`[${width}] PAGEERROR: ${e.message}`));

    await page.goto("http://localhost:3000/", { waitUntil: "networkidle" });
    await page.waitForTimeout(2000);

    const h = await page.evaluate(() => document.body.scrollHeight);
    for (let y = 0; y < h; y += 700) {
      await page.evaluate((y) => window.scrollTo(0, y), y);
      await page.waitForTimeout(80);
    }
    await page.evaluate(() => window.scrollTo(0, 0));
    await page.waitForTimeout(400);

    const r = await page.evaluate(() => {
      const de = document.documentElement;
      const cw = de.clientWidth;
      // Elements whose box extends past the viewport right edge AND are not
      // contained by any ancestor with a non-visible overflow-x.
      const offenders = [];
      document.querySelectorAll("*").forEach((el) => {
        const rect = el.getBoundingClientRect();
        if (rect.width === 0 || rect.right <= cw + 0.5) return;
        let p = el.parentElement;
        while (p && p !== de) {
          if (getComputedStyle(p).overflowX !== "visible") return;
          p = p.parentElement;
        }
        offenders.push(
          `${el.tagName.toLowerCase()} right=${rect.right.toFixed(1)} w=${rect.width.toFixed(1)} | ${(el.className || "").toString().slice(0, 70)}`
        );
      });

      // Anchor targets should clear the sticky header.
      const anchors = Array.from(document.querySelectorAll("section[id], div[id]"))
        .map((el) => el.id)
        .filter(Boolean);

      return {
        cw,
        scrollW: de.scrollWidth,
        overflow: de.scrollWidth - cw,
        offenders: offenders.slice(0, 8),
        anchorCount: anchors.length,
        anchors: anchors.slice(0, 12),
      };
    });

    console.log(`\n=== ${width}px ===`);
    console.log(`clientW=${r.cw} scrollW=${r.scrollW} overflow=${r.overflow}px`);
    console.log(`unclipped offenders: ${r.offenders.length}`);
    r.offenders.forEach((o) => console.log("  " + o));
    if (width === 1440) console.log(`anchors (${r.anchorCount}): ${r.anchors.join(", ")}`);

    await page.screenshot({ path: `.tmp-v-${width}.png`, fullPage: width === 390 });
    await page.close();
  }

  console.log("\n=== CONSOLE ERRORS ===");
  console.log(errs.length ? errs.join("\n") : "(none)");

  await browser.close();
})();
