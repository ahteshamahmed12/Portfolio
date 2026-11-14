const { chromium } = require("C:/Users/dell/AppData/Roaming/npm/node_modules/omniroute/node_modules/playwright");
const EXE = "C:/Users/dell/AppData/Local/ms-playwright/chromium_headless_shell-1208/chrome-headless-shell-win64/chrome-headless-shell.exe";

(async () => {
  const browser = await chromium.launch({ executablePath: EXE });
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const page = await ctx.newPage();

  const errs = [];
  page.on("console", (m) => m.type() === "error" && errs.push(m.text().slice(0, 300)));
  page.on("pageerror", (e) => errs.push("PAGEERROR: " + e.message.slice(0, 300)));

  await page.goto("http://localhost:3000/", { waitUntil: "networkidle" });
  await page.waitForTimeout(2500);

  const report = await page.evaluate(() => {
    const out = [];
    const push = (label, el) => {
      if (!el) return out.push({ label, missing: true });
      const cs = getComputedStyle(el);
      const r = el.getBoundingClientRect();
      out.push({
        label,
        text: (el.textContent || "").trim().slice(0, 48),
        color: cs.color,
        bgImage: cs.backgroundImage.slice(0, 60),
        bgClip: cs.webkitBackgroundClip || cs.backgroundClip,
        opacity: cs.opacity,
        display: cs.display,
        visibility: cs.visibility,
        w: Math.round(r.width),
        h: Math.round(r.height),
        top: Math.round(r.top),
      });
    };
    push("h1", document.querySelector("#home h1"));
    push("h1 name span", document.querySelector("#home h1 span"));
    push("role line div", document.querySelector("#home div[aria-live]"));
    push("role A span", document.querySelector("#home div[aria-live] > span:first-child"));
    push("role-flip span", document.querySelector("#home .role-flip"));
    push("description p", document.querySelector("#home p"));
    push("primary btn", document.querySelector('#home a[href="#projects"]'));

    // Any element whose text is transparent with no background image = invisible text
    const ghosts = [];
    document.querySelectorAll("#home *").forEach((el) => {
      if (!el.textContent || !el.textContent.trim()) return;
      if (el.children.length) return;
      const cs = getComputedStyle(el);
      const transparent = /rgba?\([^)]*,\s*0\)/.test(cs.color) || cs.color === "transparent";
      const noBg = cs.backgroundImage === "none";
      if (transparent && noBg) ghosts.push({ tag: el.tagName, cls: (el.className || "").toString().slice(0, 70), text: el.textContent.trim().slice(0, 40) });
    });
    return { out, ghosts };
  });

  console.log("=== console errors ===");
  console.log(errs.length ? errs.join("\n") : "(none)");
  console.log("\n=== element report ===");
  console.table(report.out);
  console.log("\n=== invisible (transparent text, no bg-image) ===");
  console.log(report.ghosts.length ? report.ghosts : "(none)");

  await page.screenshot({ path: ".tmp-visible-hero.png", clip: { x: 0, y: 0, width: 1440, height: 760 } });
  console.log("\nscreenshot -> .tmp-visible-hero.png");

  await browser.close();
})();
