const { chromium } = require("C:/Users/dell/AppData/Roaming/npm/node_modules/omniroute/node_modules/playwright");
const EXE = "C:/Users/dell/AppData/Local/ms-playwright/chromium_headless_shell-1208/chrome-headless-shell-win64/chrome-headless-shell.exe";
(async () => {
  const browser = await chromium.launch({ executablePath: EXE });
  const page = await browser.newPage({ viewport: { width: 390, height: 900 } });
  await page.goto("http://localhost:3000/", { waitUntil: "networkidle" });
  await page.waitForTimeout(1500);
  const r = await page.evaluate(() => {
    const de = document.documentElement, cw = de.clientWidth;
    let target = null;
    document.querySelectorAll("*").forEach((el) => {
      if (target) return;
      const rect = el.getBoundingClientRect();
      if (rect.width === 0) return;
      if (rect.right > cw + 0.5) {
        let p = el.parentElement, clipped = false;
        while (p && p !== de) { if (getComputedStyle(p).overflowX !== "visible") { clipped = true; break; } p = p.parentElement; }
        if (!clipped && (el.className||"").toString().includes("lg:col-span-3")) target = el;
      }
    });
    if (!target) return "target not found";
    const chain = [];
    let el = target;
    while (el && el !== document.documentElement.parentElement) {
      const rect = el.getBoundingClientRect();
      const cs = getComputedStyle(el);
      chain.push({
        tag: el.tagName.toLowerCase(),
        cls: (el.className || "").toString().slice(0, 60),
        left: +rect.left.toFixed(2),
        right: +rect.right.toFixed(2),
        w: +rect.width.toFixed(2),
        pad: cs.paddingLeft + " / " + cs.paddingRight,
        mar: cs.marginLeft + " / " + cs.marginRight,
        display: cs.display,
        gap: cs.gap,
        gridCols: cs.gridTemplateColumns,
        pos: cs.position,
      });
      el = el.parentElement;
    }
    return { cw, scrollW: de.scrollWidth, chain };
  });
  console.log(JSON.stringify(r, null, 2));
  await browser.close();
})();
