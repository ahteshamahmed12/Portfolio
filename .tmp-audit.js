const { chromium } = require("C:/Users/dell/AppData/Roaming/npm/node_modules/omniroute/node_modules/playwright");

const EXE =
  "C:/Users/dell/AppData/Local/ms-playwright/chromium_headless_shell-1208/chrome-headless-shell-win64/chrome-headless-shell.exe";

function lum(rgb) {
  const [r, g, b] = rgb.map((v) => {
    const s = v / 255;
    return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}
function contrast(a, b) {
  const [l1, l2] = [lum(a), lum(b)].sort((x, y) => y - x);
  return +((l1 + 0.05) / (l2 + 0.05)).toFixed(2);
}
const parse = (s) => (s.match(/\d+/g) || []).slice(0, 3).map(Number);

(async () => {
  const browser = await chromium.launch({ executablePath: EXE });
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  const errs = [];
  page.on("console", (m) => m.type() === "error" && errs.push(m.text()));
  page.on("pageerror", (e) => errs.push("PAGEERROR: " + e.message));

  await page.goto("http://localhost:3000/", { waitUntil: "networkidle" });
  await page.waitForTimeout(2000);

  const report = await page.evaluate(() => {
    const out = {};

    // 1. Reveal elements: are any stuck invisible after load?
    const reveals = Array.from(document.querySelectorAll("[data-reveal], .reveal"));
    out.revealCount = reveals.length;
    out.revealHidden = reveals
      .filter((el) => {
        const cs = getComputedStyle(el);
        return parseFloat(cs.opacity) < 0.9;
      })
      .map((el) => ({
        cls: el.className.slice(0, 60),
        opacity: getComputedStyle(el).opacity,
        text: (el.textContent || "").trim().slice(0, 40),
      }));

    // 2. Images: any broken / zero-size / missing alt
    out.images = Array.from(document.querySelectorAll("img")).map((im) => ({
      src: (im.getAttribute("src") || "").slice(-40),
      natural: im.naturalWidth + "x" + im.naturalHeight,
      alt: im.getAttribute("alt"),
      broken: im.complete && im.naturalWidth === 0,
    }));
    out.brokenImages = out.images.filter((i) => i.broken);

    // 3. Links: empty href, placeholder, or # only
    out.badLinks = Array.from(document.querySelectorAll("a")).filter((a) => {
      const h = a.getAttribute("href");
      return !h || h === "#" || h === "" || /example\.com|TODO|placeholder/i.test(h);
    }).length;

    // 4. Buttons with no accessible name
    out.namelessButtons = Array.from(document.querySelectorAll("button")).filter(
      (b) =>
        !(b.textContent || "").trim() &&
        !b.getAttribute("aria-label") &&
        !b.getAttribute("title")
    ).length;

    // 5. Horizontal overflow
    out.docScrollW = document.documentElement.scrollWidth;
    out.docClientW = document.documentElement.clientWidth;
    out.overflow = document.documentElement.scrollWidth > document.documentElement.clientWidth + 1;
    out.overflowers = Array.from(document.querySelectorAll("*"))
      .filter((el) => el.getBoundingClientRect().right > document.documentElement.clientWidth + 1)
      .slice(0, 8)
      .map((el) => ({
        tag: el.tagName.toLowerCase(),
        cls: (el.className || "").toString().slice(0, 50),
        right: Math.round(el.getBoundingClientRect().right),
      }));

    // 6. Headings outline
    out.headings = Array.from(document.querySelectorAll("h1,h2,h3,h4")).map(
      (h) => h.tagName + " " + (h.textContent || "").trim().slice(0, 50)
    );

    // 7. Palette actually in use (sampled text colors)
    const colors = {};
    document.querySelectorAll("h1,h2,h3,p,a,span,li").forEach((el) => {
      const c = getComputedStyle(el).color;
      colors[c] = (colors[c] || 0) + 1;
    });
    out.topTextColors = Object.entries(colors)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 8);

    out.bodyBg = getComputedStyle(document.body).backgroundColor;

    return out;
  });

  // contrast of the main text colors on the page background
  const pageBg = parse(report.bodyBg);
  const contrasts = report.topTextColors.map(([c, n]) => ({
    color: c,
    count: n,
    contrast: contrast(parse(c), pageBg),
  }));

  console.log("=== IMAGES ===");
  console.log(JSON.stringify(report.images, null, 2));
  console.log("\nbroken:", report.brokenImages.length);

  console.log("\n=== REVEAL ===");
  console.log("total:", report.revealCount, "| still hidden:", report.revealHidden.length);
  if (report.revealHidden.length) console.log(JSON.stringify(report.revealHidden, null, 2));

  console.log("\n=== A11Y ===");
  console.log("bad links:", report.badLinks, "| nameless buttons:", report.namelessButtons);

  console.log("\n=== OVERFLOW ===");
  console.log("overflow:", report.overflow, `(${report.docScrollW} vs ${report.docClientW})`);
  if (report.overflowers.length) console.log(JSON.stringify(report.overflowers, null, 2));

  console.log("\n=== CONTRAST (on " + report.bodyBg + ") ===");
  console.log(JSON.stringify(contrasts, null, 2));

  console.log("\n=== HEADINGS ===");
  console.log(report.headings.join("\n"));

  console.log("\n=== ERRORS ===");
  console.log(errs.length ? errs.join("\n") : "(none)");

  await browser.close();
})();
