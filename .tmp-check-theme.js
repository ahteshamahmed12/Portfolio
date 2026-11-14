const { chromium } = require("C:/Users/dell/AppData/Roaming/npm/node_modules/omniroute/node_modules/playwright");

(async () => {
  const browser = await chromium.launch({
    executablePath:
      "C:/Users/dell/AppData/Local/ms-playwright/chromium_headless_shell-1208/chrome-headless-shell-win64/chrome-headless-shell.exe",
  });
  const page = await browser.newPage({ colorScheme: "dark" });

  const errors = [];
  const warnings = [];
  page.on("console", (m) => {
    const t = m.type();
    const text = m.text();
    if (t === "error") errors.push(text);
    if (t === "warning") warnings.push(text);
  });
  page.on("pageerror", (e) => errors.push("PAGEERROR: " + e.message));

  await page.goto("http://localhost:3000/", { waitUntil: "networkidle" });
  await page.waitForTimeout(2500);

  const info = await page.evaluate(() => {
    const html = document.documentElement;
    const body = document.body;
    const cs = getComputedStyle(body);
    const bg = getComputedStyle(html);
    return {
      htmlClass: html.className,
      htmlDataTheme: html.getAttribute("data-theme"),
      htmlStyle: html.getAttribute("style"),
      bodyBg: cs.backgroundColor,
      bodyColor: cs.color,
      htmlBg: bg.backgroundColor,
      localStorageKeys: Object.keys(localStorage),
      themeToggleButtons: document.querySelectorAll(
        '[aria-label*="theme" i], [aria-label*="theme" i] button, button[title*="theme" i]'
      ).length,
      // any element whose text mentions dark/light mode toggle
      toggleish: Array.from(document.querySelectorAll("button")).filter((b) =>
        /dark|light|theme/i.test(b.getAttribute("aria-label") || "") ||
        /dark|light|theme/i.test(b.getAttribute("title") || "") ||
        /dark|light|theme/i.test(b.textContent || "")
      ).map((b) => (b.getAttribute("aria-label") || b.getAttribute("title") || b.textContent || "").trim().slice(0, 60)),
    };
  });

  console.log("=== PAGE STATE (colorScheme forced dark) ===");
  console.log(JSON.stringify(info, null, 2));
  console.log("\n=== CONSOLE ERRORS ===");
  console.log(errors.length ? errors.join("\n") : "(none)");
  console.log("\n=== CONSOLE WARNINGS ===");
  console.log(warnings.length ? warnings.join("\n") : "(none)");

  await page.screenshot({ path: ".tmp-shot-dark.png", fullPage: false });
  await browser.close();
})();
