const { chromium } = require("C:/Users/dell/AppData/Roaming/npm/node_modules/omniroute/node_modules/playwright");
const EXE = "C:/Users/dell/AppData/Local/ms-playwright/chromium_headless_shell-1208/chrome-headless-shell-win64/chrome-headless-shell.exe";
(async () => {
  const browser = await chromium.launch({ executablePath: EXE });
  for (const w of [320, 390, 768, 1024, 1440, 1920]) {
    const page = await browser.newPage({ viewport: { width: w, height: 900 } });
    const errs = [];
    page.on("pageerror", (e) => errs.push(e.message));
    await page.goto("http://localhost:3000/", { waitUntil: "networkidle" });
    await page.waitForTimeout(1200);
    const r = await page.evaluate(() => {
      const de = document.documentElement;
      const clipped = getComputedStyle(de).overflowX + "/" + getComputedStyle(document.body).overflowX;
      const offenders = [];
      document.querySelectorAll("*").forEach((el) => {
        const rect = el.getBoundingClientRect();
        if (rect.width === 0) return;
        if (rect.right > de.clientWidth + 1 || rect.left < -1) {
          // only report if it actually causes scroll (not inside an overflow-hidden ancestor)
          let p = el.parentElement, hidden = false;
          while (p && p !== de) {
            const ox = getComputedStyle(p).overflowX;
            if (ox === "hidden" || ox === "clip") { hidden = true; break; }
            p = p.parentElement;
          }
          if (!hidden) offenders.push(el.tagName.toLowerCase() + "." + (el.className||"").toString().slice(0,40));
        }
      });
      return { scrollW: de.scrollWidth, clientW: de.clientWidth, scrolls: de.scrollWidth > de.clientWidth + 1, clipped, offenders: offenders.slice(0,6) };
    });
    console.log(`${w}px -> scrollW=${r.scrollW} clientW=${r.clientW} hScroll=${r.scrolls ? "YES ✗" : "no ✓"} overflowX=${r.clipped}`);
    if (r.offenders.length) console.log("   unclipped offenders:", JSON.stringify(r.offenders));
    if (errs.length) console.log("   errors:", errs.join("; "));
    await page.close();
  }
  await browser.close();
})();
