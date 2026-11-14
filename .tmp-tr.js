const { chromium } = require("C:/Users/dell/AppData/Roaming/npm/node_modules/omniroute/node_modules/playwright");
const EXE = "C:/Users/dell/AppData/Local/ms-playwright/chromium_headless_shell-1208/chrome-headless-shell-win64/chrome-headless-shell.exe";
(async () => {
  const browser = await chromium.launch({ executablePath: EXE });
  const page = await browser.newPage({ viewport: { width: 390, height: 900 } });
  await page.goto("http://localhost:3000/", { waitUntil: "networkidle" });
  await page.waitForTimeout(1500);
  const r = await page.evaluate(() => {
    const el = document.querySelector("div.lg\:col-span-3");
    if (!el) return "not found";
    const cs = getComputedStyle(el);
    const rect = el.getBoundingClientRect();
    const parentRect = el.parentElement.getBoundingClientRect();
    return {
      rect: { l: rect.left, r: rect.right, w: rect.width },
      parentRect: { l: parentRect.left, r: parentRect.right, w: parentRect.width },
      transform: cs.transform,
      translate: cs.translate,
      inset: cs.inset,
      left: cs.left, right: cs.right,
      margin: cs.margin,
      width: cs.width,
      minWidth: cs.minWidth,
      maxWidth: cs.maxWidth,
      boxSizing: cs.boxSizing,
      justifySelf: cs.justifySelf,
      gridColumn: cs.gridColumn,
      position: cs.position,
      parentJustifyItems: getComputedStyle(el.parentElement).justifyItems,
      parentGridTemplateColumns: getComputedStyle(el.parentElement).gridTemplateColumns,
      parentWidthComputed: getComputedStyle(el.parentElement).width,
      html: el.outerHTML.slice(0, 400),
    };
  });
  console.log(JSON.stringify(r, null, 2));
  await browser.close();
})();
