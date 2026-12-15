// Скриншоты сайта для визуального ревью (Playwright из node_modules Истока).
// Запуск: node scripts\shot.cjs (BASE_URL/SHOT_DIR - опционально)
function loadPlaywright() {
  const candidates = [
    "@playwright/test",
    "D:/Projects/GitLab/istok/node_modules/@playwright/test",
    "D:/Projects/GitLab/istok/node_modules/playwright",
  ];
  for (const c of candidates) {
    try {
      return require(c);
    } catch {
      /* следующий */
    }
  }
  throw new Error("не найден @playwright/test ни локально, ни в D:/Projects/GitLab/istok");
}
const { chromium } = loadPlaywright();
const fs = require("fs");
const path = require("path");

const BASE = process.env.BASE_URL || "http://127.0.0.1:3005";
const OUT = process.env.SHOT_DIR || path.join(__dirname, "..", "shots");
const sizes = [
  ["wide", 1280, 800],
  ["tablet", 768, 900],
  ["phone", 375, 800],
];
const sections = [
  ["top", null],
  ["pipeline", "#pipeline"],
  ["tech", "#tech"],
];

(async () => {
  fs.mkdirSync(OUT, { recursive: true });
  // На этой машине установлен chromium-1255 (не headless_shell): явный путь,
  // иначе playwright ищет другую сборку и падает.
  const candidates = [
    "C:/Users/DotNotFact/AppData/Local/ms-playwright/chromium-1255/chrome-win64/chrome.exe",
    undefined, // дефолтная сборка playwright на других машинах
  ];
  let browser = null;
  for (const executablePath of candidates) {
    try {
      browser = await chromium.launch(executablePath ? { executablePath } : undefined);
      break;
    } catch {
      /* следующая попытка */
    }
  }
  if (!browser) throw new Error("не удалось запустить chromium (ни chromium-1255, ни дефолтный)");
  for (const scheme of ["dark", "light"]) {
    for (const [name, width, height] of sizes) {
      const page = await browser.newPage({ viewport: { width, height }, colorScheme: scheme });
      await page.goto(BASE, { waitUntil: "networkidle" });
      await page.waitForTimeout(900);
      await page.screenshot({ path: path.join(OUT, `${name}-${scheme}-top.png`) });
      if (name === "wide") {
        for (const [sec, sel] of sections) {
          if (!sel) continue;
          const el = page.locator(sel);
          if (await el.count()) {
            await el.scrollIntoViewIfNeeded();
            await page.waitForTimeout(500);
            await el.screenshot({ path: path.join(OUT, `${name}-${scheme}-${sec}.png`) });
          }
        }
      }
      await page.close();
    }
  }
  await browser.close();
  console.log("готово:", OUT);
})();
