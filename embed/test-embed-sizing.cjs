/**
 * Simulates MPE parent + Products iframes. Run from repo root: node embed/test-embed-sizing.cjs
 */
const path = require("path");
const fs = require("fs");

let puppeteer;
try {
  puppeteer = require("puppeteer-core");
} catch (e) {
  console.error("Run: cd embed && npm install puppeteer-core@23 --no-save");
  process.exit(1);
}

const ROOT = path.join(__dirname, "..");
const EDGE =
  process.env.EDGE ||
  "C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe";

async function metrics(page, frameId) {
  return page.evaluate((id) => {
    const f = document.getElementById(id);
    const doc = f.contentDocument;
    const body = doc.body;
    const root =
      doc.querySelector("[data-qm-embed-root]") ||
      doc.querySelector("main") ||
      body;
    const bs = doc.defaultView.getComputedStyle(body);
    const rs = doc.defaultView.getComputedStyle(root);
    const expected =
      root === body
        ? Math.ceil(body.getBoundingClientRect().height)
        : Math.ceil(
            root.offsetTop +
              root.offsetHeight +
              (parseFloat(rs.marginBottom) || 0) +
              (parseFloat(bs.paddingBottom) || 0)
          );
    return {
      iframeH: Math.round(f.getBoundingClientRect().height),
      expected,
      diff: Math.round(f.getBoundingClientRect().height) - expected,
      verticalOverflowPx:
        doc.documentElement.scrollHeight - doc.documentElement.clientHeight,
      horizontalOverflowPx:
        doc.documentElement.scrollWidth - doc.documentElement.clientWidth,
    };
  }, frameId);
}

(async () => {
  if (!fs.existsSync(EDGE)) {
    console.log(JSON.stringify({ skip: "Microsoft Edge not found" }));
    process.exit(0);
  }

  const browser = await puppeteer.launch({
    executablePath: EDGE,
    headless: true,
    args: ["--allow-file-access-from-files"],
  });

  const fixture =
    "file:///" + path.join(__dirname, "mpe-fixture.html").replace(/\\/g, "/");

  for (const width of [850, 480]) {
    const page = await browser.newPage();
    await page.setViewport({ width: width + 40, height: 900 });
    await page.goto(fixture, { waitUntil: "networkidle0", timeout: 120000 });
    await page.waitForFunction(
      () =>
        document.getElementById("vector").offsetHeight > 200 &&
        document.getElementById("quiz").offsetHeight > 500,
      { timeout: 25000 }
    );
    console.log(
      JSON.stringify({
        width,
        vector: await metrics(page, "vector"),
        quiz: await metrics(page, "quiz"),
      })
    );
    await page.close();
  }

  await browser.close();
})();