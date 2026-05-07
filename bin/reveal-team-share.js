#!/usr/bin/env node

import { existsSync } from "node:fs";
import { cp, mkdir, readFile, readdir, writeFile } from "node:fs/promises";
import path from "node:path";
import process from "node:process";
import { fileURLToPath } from "node:url";

const packageRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const templateDir = path.join(packageRoot, "template", "default");
const packageJsonPath = path.join(packageRoot, "package.json");
const rawPackageJson = await readFile(packageJsonPath, "utf8");
const packageJson = JSON.parse(rawPackageJson);

function printHelp() {
  console.log(`reveal-team-share

Usage:
  npx reveal-team-share init my-deck
  reveal-team-share init my-deck
  reveal-team-share export-pdf

Commands:
  init [dir]     Create a new deck project
  export-pdf     Export the current deck project to PDF
  help           Show this message
`);
}

function sanitizePackageName(input) {
  return (
    input
      .trim()
      .toLowerCase()
      .replace(/[^a-z0-9-_]+/g, "-")
      .replace(/^-+|-+$/g, "") || "reveal-share-deck"
  );
}

async function ensureTargetDir(targetDir) {
  if (!existsSync(targetDir)) {
    await mkdir(targetDir, { recursive: true });
    return;
  }

  const entries = await readdir(targetDir);
  if (entries.length > 0) {
    throw new Error(`Target directory is not empty: ${targetDir}`);
  }
}

async function initProject(targetArg = "my-deck") {
  const targetDir = path.resolve(process.cwd(), targetArg);
  const projectName = sanitizePackageName(path.basename(targetDir));
  const dependencySource = process.env.REVEAL_TEAM_SHARE_PACKAGE || `^${packageJson.version}`;

  await ensureTargetDir(targetDir);
  await cp(templateDir, targetDir, { recursive: true });

  const targetPackageJsonPath = path.join(targetDir, "package.json");
  const targetPackageJson = JSON.parse(await readFile(targetPackageJsonPath, "utf8"));
  targetPackageJson.name = projectName;
  targetPackageJson.dependencies["reveal-team-share"] = dependencySource;
  await writeFile(targetPackageJsonPath, `${JSON.stringify(targetPackageJson, null, 2)}\n`);

  console.log(`Created ${projectName} in ${targetDir}

Next steps:
  cd ${path.relative(process.cwd(), targetDir) || "."}
  npm install
  npm run dev
`);
}

async function exportPdf() {
  await import("../scripts/export-pdf.mjs");
}

const [command = "help", targetArg] = process.argv.slice(2);

try {
  if (command === "help" || command === "--help" || command === "-h") {
    printHelp();
  } else if (command === "init") {
    await initProject(targetArg);
  } else if (command === "export-pdf") {
    await exportPdf();
  } else {
    console.error(`Unknown command: ${command}\n`);
    printHelp();
    process.exitCode = 1;
  }
} catch (error) {
  console.error(error instanceof Error ? error.message : String(error));
  process.exitCode = 1;
}
