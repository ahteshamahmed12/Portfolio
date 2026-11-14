const { chromium } = require("C:/Users/dell/AppData/Roaming/npm/node_modules/omniroute/node_modules/playwright");
const EXE = "C:/Users/dell/AppData/Local/ms-playwright/chromium_headless_shell-1208/chrome-headless-shell-win64/chrome-headless-shell.exe";
(async () => {
  const b = await chromium.launch({ executablePath: EXE });
  const p = await b.newPage({ viewport: { width: 390, height: 900 } });
  await p.goto("http://localhost:3000/", { waitUntil: "networkidle" });
  await p.waitForTimeout(2000);
  const r = await p.evaluate(() => ({
    htmlOX: getComputedStyle(document.documentElement).overflowX,
    bodyOX: getComputedStyle(document.body).overflowX,
    htmlClip: getComputedStyle(document.documentElement).overflowClipMargin,
    sheets: Array.from(document.styleSheets).length,
    // find whether the rule text exists in any stylesheet
    hasClipRule: Array.from(document.styleSheets).some((s) => {
      try { return Array.from(s.cssRules).some((r) => r.cssText && r.cssText.includes("overflow-x: clip")); }
      catch (e) { return false; }
    }),
  }));
  console.log(JSON.stringify(r, null, 2));
  await b.close();
})();
