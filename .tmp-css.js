const { chromium } = require("C:/Users/dell/AppData/Roaming/npm/node_modules/omniroute/node_modules/playwright");
const EXE = "C:/Users/dell/AppData/Local/ms-playwright/chromium_headless_shell-1208/chrome-headless-shell-win64/chrome-headless-shell.exe";

(async () => {
  const browser = await chromium.launch({ executablePath: EXE });
  const page = await (await browser.newContext({ viewport: { width: 1440, height: 900 } })).newPage();
  await page.goto("http://localhost:3000/", { waitUntil: "networkidle" });
  await page.waitForTimeout(1200);

  const found = await page.evaluate(() => {
    const hits = [];
    // Recurse into @layer / @media wrappers — Tailwind v4 nests utilities there.
    const walk = (rules, ctx) => {
      for (const r of rules) {
        if (r.selectorText && /text-base/.test(r.selectorText)) {
          hits.push({ ctx, sel: r.selectorText, decl: r.style.cssText });
        }
        if (r.cssRules) walk(r.cssRules, ctx + " > " + (r.conditionText || r.name || r.constructor.name));
      }
    };
    for (const sheet of document.styleSheets) {
      let rules;
      try { rules = sheet.cssRules; } catch { continue; }
      walk(rules, sheet.href ? sheet.href.split("/").pop() : "inline<style>");
    }
    return hits;
  });

  console.log("=== compiled CSS rules for `text-base` (recursed through @layer/@media) ===");
  if (!found.length) console.log("(none)");
  for (const h of found) {
    console.log(`\nctx: ${h.ctx}\n  ${h.sel} { ${h.decl} }`);
  }
  await browser.close();
})();
