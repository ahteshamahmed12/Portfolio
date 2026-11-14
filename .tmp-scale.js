const { chromium } = require("C:/Users/dell/AppData/Roaming/npm/node_modules/omniroute/node_modules/playwright");
const EXE = "C:/Users/dell/AppData/Local/ms-playwright/chromium_headless_shell-1208/chrome-headless-shell-win64/chrome-headless-shell.exe";

(async () => {
  const browser = await chromium.launch({ executablePath: EXE });
  const page = await (await browser.newContext({ viewport: { width: 1440, height: 900 } })).newPage();
  await page.goto("http://localhost:3000/", { waitUntil: "networkidle" });
  await page.waitForTimeout(1500);

  const data = await page.evaluate(() => {
    const fontSizes = new Map();
    const radii = new Map();
    document.querySelectorAll("*").forEach((el) => {
      const cs = getComputedStyle(el);
      const r = el.getBoundingClientRect();
      const hasText = [...el.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim());
      if (hasText && r.width > 0) {
        const fs = cs.fontSize;
        if (!fontSizes.has(fs)) fontSizes.set(fs, []);
        if (fontSizes.get(fs).length < 3) fontSizes.get(fs).push(`${el.tagName.toLowerCase()}.${(el.className || "").toString().slice(0, 55)}`);
      }
      const br = cs.borderRadius;
      if (br && br !== "0px" && r.width > 0) {
        if (!radii.has(br)) radii.set(br, []);
        if (radii.get(br).length < 3) radii.get(br).push(`${el.tagName.toLowerCase()}.${(el.className || "").toString().slice(0, 55)}`);
      }
    });
    const s = (m) => [...m.entries()].map(([k, v]) => ({ value: k, count: v.length, samples: v })).sort((a, b) => parseFloat(a.value) - parseFloat(b.value));
    return { fontCount: fontSizes.size, fontSizes: s(fontSizes), radiiCount: radii.size, radii: s(radii) };
  });

  console.log(`### DISTINCT FONT SIZES: ${data.fontCount}`);
  for (const f of data.fontSizes) console.log(`  ${f.value.padEnd(8)} e.g. ${f.samples[0]}`);
  console.log(`\n### DISTINCT BORDER RADII: ${data.radiiCount}`);
  for (const r of data.radii) console.log(`  ${r.value.padEnd(28)} e.g. ${r.samples[0]}`);

  await browser.close();
})();
