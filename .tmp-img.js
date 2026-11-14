const { chromium } = require("C:/Users/dell/AppData/Roaming/npm/node_modules/omniroute/node_modules/playwright");
const EXE = "C:/Users/dell/AppData/Local/ms-playwright/chromium_headless_shell-1208/chrome-headless-shell-win64/chrome-headless-shell.exe";

(async () => {
  const browser = await chromium.launch({ executablePath: EXE });
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const page = await ctx.newPage();

  const failed = [];
  page.on("requestfailed", (r) => failed.push(`${r.url()} :: ${r.failure()?.errorText}`));
  page.on("response", (r) => {
    if (r.status() >= 400) failed.push(`${r.status()} ${r.url()}`);
  });

  await page.goto("http://localhost:3000/", { waitUntil: "networkidle" });
  await page.waitForTimeout(2500);

  const info = await page.evaluate(() => {
    const img = document.querySelector("#home img");
    const card = document.querySelector("#home .hero-tilt");
    const col = document.querySelector("#home .hero-fade-up:last-of-type");
    const chip = document.querySelector("#home .hero-chip");
    const rect = (el) => {
      if (!el) return null;
      const r = el.getBoundingClientRect();
      const cs = getComputedStyle(el);
      return {
        w: Math.round(r.width), h: Math.round(r.height),
        top: Math.round(r.top), left: Math.round(r.left),
        opacity: cs.opacity, visibility: cs.visibility, display: cs.display,
        position: cs.position, transform: cs.transform.slice(0, 40),
      };
    };
    return {
      img: img
        ? {
            src: img.getAttribute("src"),
            currentSrc: img.currentSrc,
            complete: img.complete,
            naturalW: img.naturalWidth,
            naturalH: img.naturalHeight,
            rect: rect(img),
          }
        : "NO <img> IN #home",
      card: rect(card),
      cardHTML: card ? card.outerHTML.slice(0, 300) : null,
      col: rect(col),
      chip: chip ? { ...rect(chip), text: chip.textContent.trim() } : "NO CHIP",
      rightColChildren: col ? col.children.length : 0,
    };
  });

  console.log("=== failed requests ===", failed.length ? failed : "(none)");
  console.log("\n=== image state ===");
  console.log(JSON.stringify(info.img, null, 2));
  console.log("\n=== card rect ===", JSON.stringify(info.card));
  console.log("\n=== right column rect ===", JSON.stringify(info.col));
  console.log("\n=== chip ===", JSON.stringify(info.chip));

  await browser.close();
})();
