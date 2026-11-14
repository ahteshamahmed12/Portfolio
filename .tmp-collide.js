const { chromium } = require("C:/Users/dell/AppData/Roaming/npm/node_modules/omniroute/node_modules/playwright");
const EXE = "C:/Users/dell/AppData/Local/ms-playwright/chromium_headless_shell-1208/chrome-headless-shell-win64/chrome-headless-shell.exe";

(async () => {
  const browser = await chromium.launch({ executablePath: EXE });
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const page = await ctx.newPage();
  await page.goto("http://localhost:3000/", { waitUntil: "networkidle" });
  await page.waitForTimeout(1500);
  page.on("pageerror", (e) => console.log("PAGEERROR:", e.message));

  const report = await page.evaluate(() => {
    const out = [];
    document.querySelectorAll("p, h1, h2, h3, span, div").forEach((el) => {
      if (!/\btext-base\b/.test(el.className || "")) return;
      const cs = getComputedStyle(el);
      out.push({
        tag: el.tagName.toLowerCase(),
        cls: (el.className || "").slice(0, 90),
        text: (el.textContent || "").trim().slice(0, 34),
        color: cs.color,
        fontSize: cs.fontSize,
        bg: cs.backgroundColor,
      });
    });
    return out;
  });

  console.log("=== every element carrying `text-base` (viewport 1440px, so `sm:` is active) ===");
  console.log(JSON.stringify(report, null, 2));

  // What does Tailwind actually generate for `.text-base`?
  const rule = await page.evaluate(() => {
    const hits = [];
    for (const sheet of document.styleSheets) {
      let rules;
      try { rules = sheet.cssRules; } catch { continue; }
      for (const r of rules) {
        if (r.selectorText && r.selectorText.includes("text-base")) {
          hits.push(r.selectorText + " { " + r.style.cssText + " }");
        }
      }
    }
    return hits;
  });
  console.log("\n=== generated CSS rules matching `text-base` ===");
  console.log(rule.length ? rule.join("\n") : "(none found in stylesheets)");

  await browser.close();
})();
