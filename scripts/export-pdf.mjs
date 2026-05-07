import { chromium } from "playwright-core";
import { PDFDocument } from "pdf-lib";
import { spawn } from "node:child_process";
import { mkdir } from "node:fs/promises";
import { existsSync } from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";

const root = path.resolve(".");
const outputDir = path.join(root, "dist");
const outputFile = path.join(outputDir, "team-share-template.pdf");
const port = process.env.PORT || "4173";
const url = `http://127.0.0.1:${port}`;
const deckEntry = process.env.REVEAL_SHARE_DECK || path.join("content", "slides.js");
const deckPath = path.resolve(root, deckEntry);
const npmCommand = process.platform === "win32" ? "npm.cmd" : "npm";
const chromeCandidates = [
  process.env.CHROME_PATH,
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  "/Applications/Chromium.app/Contents/MacOS/Chromium",
  "/usr/bin/google-chrome",
  "/usr/bin/chromium",
  "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe",
  "C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe",
  "C:\\Program Files\\Chromium\\Application\\chrome.exe",
].filter(Boolean);
const executablePath = chromeCandidates.find((candidate) => existsSync(candidate));
const deckModule = await import(pathToFileURL(deckPath).href);
const deck = deckModule.deck || deckModule.default;

if (!deck || !Array.isArray(deck.slides)) {
  throw new Error(`Unable to load a valid deck from ${deckEntry}`);
}

await mkdir(outputDir, { recursive: true });

const server = spawn(npmCommand, ["run", "preview", "--", "--port", port], {
  cwd: root,
  stdio: "ignore",
});

async function waitForServer(page) {
  const deadline = Date.now() + 20000;
  while (Date.now() < deadline) {
    try {
      await page.goto(url, { waitUntil: "networkidle", timeout: 2000 });
      return;
    } catch {
      await new Promise((resolve) => setTimeout(resolve, 500));
    }
  }
  throw new Error(`Timed out waiting for ${url}`);
}

try {
  const browser = await chromium.launch({
    executablePath,
    channel: executablePath ? undefined : "chrome",
  });
  const page = await browser.newPage({ viewport: { width: 1720, height: 900 } });
  await waitForServer(page);
  const merged = await PDFDocument.create();

  for (let index = 0; index < deck.slides.length; index += 1) {
    await page.goto(`${url}/#/${index}`, { waitUntil: "networkidle" });
    await page.waitForTimeout(120);
    const buffer = await page.pdf({
      width: "1720px",
      height: "900px",
      printBackground: true,
      margin: { top: 0, right: 0, bottom: 0, left: 0 },
      pageRanges: "1",
    });
    const single = await PDFDocument.load(buffer);
    const [copied] = await merged.copyPages(single, [0]);
    merged.addPage(copied);
  }

  const mergedBytes = await merged.save();
  await import("node:fs/promises").then(({ writeFile }) => writeFile(outputFile, mergedBytes));
  await browser.close();
  console.log(outputFile);
} finally {
  server.kill();
}
