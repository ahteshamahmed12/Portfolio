const { chromium } = require("C:/Users/dell/AppData/Roaming/npm/node_modules/omniroute/node_modules/playwright");

const EXE =
  "C:/Users/dell/AppData/Local/ms-playwright/chromium_headless_shell-1208/chrome-headless-shell-win64/chrome-headless-shell.exe";

(async () => {
  const browser = await chromium.launch({ executablePath: EXE });
  const results = {};

  for (const scheme of ["dark", "light", "no-preference"]) {
    const page = await browser.newPage({ colorScheme: scheme });
    const errs = [];
    page.on("console", (m) => m.type() === "error" && errs.push(m.text()));
    page.on("pageerror", (e) => errs.push("PAGEERROR: " + e.message));
    await page.goto("http://localhost:3000/", { waitUntil: "networkidle" });
    await page.waitForTimeout(1500);
    results[scheme] = await page.evaluate(() => {
      const cs = getComputedStyle(document.body);
      return {
        bodyBg: cs.backgroundColor,
        bodyColor: cs.color,
        dataTheme: document.documentElement.getAttribute("data-theme"),
      };
    });
    results[scheme].errors = errs;
    await page.close();
  }

  console.log(JSON.stringify(results, null, 2));
  const bg = new Set(Object.values(results).map((r) => r.bodyBg));
  console.log("\nBackgrounds identical across all OS schemes:", bg.size === 1 ? "YES ✓" : "NO ✗ -> " + [...bg].join(", "));
  await browser.close();
})();
