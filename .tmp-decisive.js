const { chromium } = require("C:/Users/dell/AppData/Roaming/npm/node_modules/omniroute/node_modules/playwright");
const EXE = "C:/Users/dell/AppData/Local/ms-playwright/chromium_headless_shell-1208/chrome-headless-shell-win64/chrome-headless-shell.exe";

const OLD = "Co-Founder of";           // deleted Hero sub-head
const NEW = "aria-live";               // current Hero role line

(async () => {
  const browser = await chromium.launch({ executablePath: EXE });
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const page = await ctx.newPage();

  const all = [];
  page.on("console", (m) => all.push(`[${m.type()}] ${m.text().slice(0, 500)}`));
  page.on("pageerror", (e) => all.push(`[PAGEERROR] ${e.message.slice(0, 500)}`));

  const chunkBodies = {};
  page.on("response", async (r) => {
    const u = r.url();
    if (!/\/_next\/static\/chunks\//.test(u)) return;
    if (!/app_components|_0x0|_1anvha|_219uq/.test(u)) return;
    try {
      const b = await r.text();
      const name = u.split("/").pop();
      chunkBodies[name] = {
        bytes: b.length,
        lastMod: r.headers()["last-modified"] || "-",
        cache: r.headers()["cache-control"] || "-",
        etag: r.headers()["etag"] || "-",
        hasOLD: b.includes(OLD),
        hasNEW: b.includes(NEW),
        hasTerminalSvg: b.includes("lucide-terminal"),
      };
    } catch {}
  });

  await page.goto("http://localhost:3000/", { waitUntil: "networkidle" });
  await page.waitForTimeout(3000);

  const sw = await page.evaluate(() => ({
    hasSW: "serviceWorker" in navigator,
    controller: navigator.serviceWorker?.controller?.scriptURL || null,
    regs: navigator.serviceWorker?.getRegistrations ? "checked" : "n/a",
  }));

  const domOld = await page.evaluate(() => !!document.querySelector("#home svg.lucide-terminal"));
  const domNew = await page.evaluate(
    () => !!document.querySelector('#home div[aria-live="polite"]')
  );

  const hydrationMsgs = all.filter((l) => /hydrat|did not match|Minified React error/i.test(l));

  console.log("=== console/page errors (all) ===");
  console.log(all.length ? all.join("\n---\n") : "(NONE)");
  console.log("\n=== hydration-classified ===");
  console.log(hydrationMsgs.length ? hydrationMsgs.join("\n") : "(NONE)");
  console.log("\n=== chunk bodies received by browser ===");
  for (const [k, v] of Object.entries(chunkBodies)) console.log(k, JSON.stringify(v));
  console.log("\n=== DOM after hydration ===");
  console.log("has OLD terminal svg in #home:", domOld);
  console.log("has NEW aria-live role line:", domNew);
  console.log("\n=== service worker ===", JSON.stringify(sw));

  await browser.close();
})();
