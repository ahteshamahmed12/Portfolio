const { chromium } = require("C:/Users/dell/AppData/Roaming/npm/node_modules/omniroute/node_modules/playwright");
const EXE = "C:/Users/dell/AppData/Local/ms-playwright/chromium_headless_shell-1208/chrome-headless-shell-win64/chrome-headless-shell.exe";

(async () => {
  const browser = await chromium.launch({ executablePath: EXE });

  for (const [name, vp] of [["desktop", { width: 1440, height: 900 }], ["tablet", { width: 900, height: 1000 }], ["mobile", { width: 390, height: 844 }]]) {
    const ctx = await browser.newContext({ viewport: vp });
    const page = await ctx.newPage();
    page.on("pageerror", (e) => console.log(`[${name}] PAGEERROR:`, e.message));
    await page.goto("http://localhost:3000/", { waitUntil: "networkidle" });
    await page.waitForTimeout(2000);

    // Freeze the infinite float so element/region shots are stable
    await page.addStyleTag({ content: `*,*::before,*::after{animation-play-state:paused !important}` });
    await page.waitForTimeout(300);

    // Does every text block now paint a distinguishable colour vs. its backdrop?
    const check = await page.evaluate(() => {
      const px = (el) => {
        const r = el.getBoundingClientRect();
        return { w: Math.round(r.width), h: Math.round(r.height), top: Math.round(r.top + scrollY) };
      };
      const heroP = document.querySelector("#home p");
      const surf = [...document.querySelectorAll("header, footer, #home, #skills")]
        .map((el) => ({ tag: el.tagName.toLowerCase(), id: el.id, bg: getComputedStyle(el).backgroundColor }));
      return {
        heroDesc: heroP ? { text: heroP.textContent.trim().slice(0, 40), color: getComputedStyle(heroP).color, size: getComputedStyle(heroP).fontSize, ...px(heroP) } : "MISSING",
        surfaces: surf,
      };
    });
    console.log(`\n########## ${name} (${vp.width}x${vp.height}) ##########`);
    console.log(JSON.stringify(check, null, 2));

    await page.screenshot({ path: `.tmp-fix-${name}.png`, fullPage: name === "desktop" });
    console.log(`-> .tmp-fix-${name}.png`);
    await ctx.close();
  }
  await browser.close();
})();
