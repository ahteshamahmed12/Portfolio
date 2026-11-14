const { chromium } = require("C:/Users/dell/AppData/Roaming/npm/node_modules/omniroute/node_modules/playwright");
const EXE = "C:/Users/dell/AppData/Local/ms-playwright/chromium_headless_shell-1208/chrome-headless-shell-win64/chrome-headless-shell.exe";
(async () => {
  const browser = await chromium.launch({ executablePath: EXE });
  const page = await browser.newPage({ viewport: { width: 390, height: 900 } });
  await page.goto("http://localhost:3000/", { waitUntil: "networkidle" });
  await page.waitForTimeout(1500);
  const r = await page.evaluate(() => {
    const de = document.documentElement, cw = de.clientWidth;
    const out = [];
    document.querySelectorAll("*").forEach((el) => {
      const rect = el.getBoundingClientRect();
      if (rect.width === 0) return;
      if (rect.right <= cw + 0.5) return;
      let p = el.parentElement, clipped = false;
      while (p && p !== de) {
        const ox = getComputedStyle(p).overflowX;
        if (ox !== "visible") { clipped = true; break; }
        p = p.parentElement;
      }
      if (!clipped) out.push(`${el.tagName.toLowerCase()} | right=${rect.right.toFixed(1)} left=${rect.left.toFixed(1)} w=${rect.width.toFixed(1)} | pos=${getComputedStyle(el).position} | ${(el.className||"").toString().slice(0,80)}`);
    });
    return { cw, scrollW: de.scrollWidth, count: out.length, out };
  });
  console.log(`clientW=${r.cw} scrollW=${r.scrollW} unclipped-overflow-count=${r.count}`);
  console.log(r.out.join("\n"));
  await browser.close();
})();
