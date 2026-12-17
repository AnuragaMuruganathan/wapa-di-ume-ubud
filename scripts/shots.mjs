// node scripts/shots.mjs <outDir> <w> <h> [mobile]: walks every section through its nav anchor, screenshots it and checks the fit.
import { chromium } from "playwright";
const [out, w, h, mobile] = process.argv.slice(2);
const b = await chromium.launch({ executablePath: process.env.CHROME_PATH, args: ["--use-angle=d3d11", "--enable-gpu", "--ignore-gpu-blocklist"] });
const c = await b.newContext({ viewport: { width: +w, height: +h }, isMobile: !!mobile, hasTouch: !!mobile, deviceScaleFactor: 1 });
const p = await c.newPage();
const errs = [];
p.on("console", (m) => ["error", "warning"].includes(m.type()) && errs.push(m.text().slice(0, 300)));
p.on("pageerror", (e) => errs.push("PAGE " + e.message));
p.on("response", (r) => r.status() >= 400 && errs.push(r.status() + " " + r.url()));
await p.addInitScript(() => { window.__cls = 0; new PerformanceObserver((l) => { for (const e of l.getEntries()) if (!e.hadRecentInput) window.__cls += e.value; }).observe({ type: "layout-shift", buffered: true }); });
await p.goto("http://localhost:3482/", { waitUntil: "load" });
await p.waitForTimeout(5600);
const ids = await p.$$eval("main > section", (s) => s.map((x) => x.id));
for (const id of ids) {
  if (id !== "home") {
    await p.evaluate((i) => { const a = document.querySelector(`.nav a[href="#${i}"]`) || Object.assign(document.createElement("a"), { href: "#" + i }); if (!a.isConnected) { document.body.append(a); a.click(); a.remove(); } else a.click(); }, id);
    await p.waitForTimeout(3300);
  }
  const m = await p.evaluate((i) => {
    const e = document.getElementById(i), r = e.getBoundingClientRect(), hd = document.querySelector(".header").offsetHeight;
    const box = i === "experiences" ? e.querySelector(".exp-stick") : e;
    return { top: Math.round(r.top - hd), extra: Math.round(box.offsetHeight - (innerHeight - hd)), over: box.scrollHeight - box.offsetHeight, hx: document.documentElement.scrollWidth - innerWidth, nav: document.querySelector("[aria-current]")?.textContent };
  }, id);
  console.log(id.padEnd(12), JSON.stringify(m));
  await p.screenshot({ path: `${out}/${w}-${id}.jpg`, type: "jpeg", quality: 80 });
}
console.log("CLS", await p.evaluate(() => window.__cls.toFixed(4)), "errors", JSON.stringify([...new Set(errs)], null, 1));
await b.close();
