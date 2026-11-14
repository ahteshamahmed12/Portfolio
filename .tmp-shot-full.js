const { chromium } = require("C:/Users/dell/AppData/Roaming/npm/node_modules/omniroute/node_modules/playwright");

const EXE =
  "C:/Users/dell/AppData/Local/ms-playwright/chromium_headless_shell-1208/chrome-headless-shell-win64/chrome-headless-shell.exe";

(async () => {
  const browser = await chromium.launch({ executablePath: EXE });
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });

  const errs = [];
  page.on("console", (m) => m.type() === "error" && errs.push(m.text()));
  page.on("pageerror", (e) => errs.push("PAGEERROR: " + e.message));

  await page.goto("http://localhost:3000/", { waitUntil: "networkidle" });
  await page.waitForTimeout(2500);

  // scroll through to trigger any scroll-based reveals, then back to top
  const h = await page.evaluate(() => document.body.scrollHeight);
  for (let y = 0; y < h; y += 600) {
    await page.evaluate((y) => window.scrollTo(0, y), y);
    await page.waitForTimeout(120);
  }
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.waitForTimeout(600);

  const sections = await page.evaluate(() =>
    Array.from(document.querySelectorAll("section, header, footer")).map((el) => ({
      tag: el.tagName.toLowerCase(),
      id: el.id || null,
      heading: (el.querySelector("h1,h2,h3")?.textContent || "").trim().slice(0, 60),
      h: Math.round(el.getBoundingClientRect().height),
    }))
  );

  console.log("=== SECTIONS ===");
  console.log(JSON.stringify(sections, null, 2));
  console.log("\n=== ERRORS ===");
  console.log(errs.length ? errs.join("\n") : "(none)");

  await page.screenshot({ path: ".tmp-full.png", fullPage: true });
  await page.setViewportSize({ width: 390, height: 844 });
  await page.waitForTimeout(800);
  await page.screenshot({ path: ".tmp-mobile.png", fullPage: true });

  await browser.close();
})();
