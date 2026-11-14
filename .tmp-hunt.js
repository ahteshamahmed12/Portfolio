const { chromium } = require("C:/Users/dell/AppData/Roaming/npm/node_modules/omniroute/node_modules/playwright");
const EXE = "C:/Users/dell/AppData/Local/ms-playwright/chromium_headless_shell-1208/chrome-headless-shell-win64/chrome-headless-shell.exe";
(async () => {
  const browser = await chromium.launch({ executablePath: EXE });
  const page = await browser.newPage({ viewport: { width: 390, height: 900 } });
  await page.goto("http://localhost:3000/", { waitUntil: "networkidle" });
  await page.waitForTimeout(1500);
  const r = await page.evaluate(() => {
    const de = document.documentElement;
    const cw = de.clientWidth;
    const rows = [];
    document.querySelectorAll("*").forEach((el) => {
      const rect = el.getBoundingClientRect();
      if (rect.width === 0) return;
      // element's own right edge beyond viewport AND it is not clipped by an ancestor
      if (rect.right > cw + 0.5) {
        let p = el.parentElement, hidden = false, hider = null;
        while (p && p !== de) {
          const ox = getComputedStyle(p).overflowX;
          if (ox === "hidden" || ox === "clip" || ox === "auto" || ox === "scroll") { hidden = true; hider = p; break; }
          p = p.parentElement;
        }
        rows.push({
          tag: el.tagName.toLowerCase(),
          cls: (el.className || "").toString().slice(0, 70),
          right: +rect.right.toFixed(1),
          width: +rect.width.toFixed(1),
          left: +rect.left.toFixed(1),
          clipped: hidden,
          hiderCls: hider ? (hider.className||"").toString().slice(0,50) : null,
          position: getComputedStyle(el).position,
        });
      }
    });
    // also: elements whose own scrollWidth exceeds clientWidth
    const inner = [];
    document.querySelectorAll("*").forEach((el) => {
      if (el.scrollWidth > el.clientWidth + 1 && el.clientWidth > 0) {
        const ox = getComputedStyle(el).overflowX;
        if (ox === "auto" || ox === "scroll") return;
        inner.push({ tag: el.tagName.toLowerCase(), cls: (el.className||"").toString().slice(0,70), sw: el.scrollWidth, cw: el.clientWidth });
      }
    });
    return { cw, scrollW: de.scrollWidth, rows: rows.filter(r=>!r.clipped).sort((a,b)=>b.right-a.right).slice(0,12), clippedCount: rows.filter(r=>r.clipped).length, inner: inner.slice(0,12), bodyW: document.body.getBoundingClientRect().width };
  });
  console.log(JSON.stringify(r, null, 2));
  await browser.close();
})();
