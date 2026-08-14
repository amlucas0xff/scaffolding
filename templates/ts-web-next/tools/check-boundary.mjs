#!/usr/bin/env node
// Enforces the Module boundary rules that a machine can check.
//
// See docs/architecture/deep-module-construction-rules.md — rules 1, 2 and 4.
//
//   node tools/check-boundary.mjs
//
// Exits non-zero on the first run that finds a violation. It never repairs.

import { readdir, readFile } from "node:fs/promises";
import { join, relative, resolve } from "node:path";

const root = resolve(import.meta.dirname, "..");
const scanned = ["app", "src", "tests"];
const sourceFile = /\.tsx?$/u;
const importSpecifier = /(?:from|import)\s*\(?\s*["']([^"']+)["']/gu;
const valueExport = /^\s*export\s+(?!type\b)/mu;

async function collect(dir) {
  const entries = await readdir(join(root, dir), {
    recursive: true,
    withFileTypes: true,
  }).catch(() => []);

  return entries
    .filter((entry) => entry.isFile() && sourceFile.test(entry.name))
    .map((entry) => relative(root, join(entry.parentPath, entry.name)));
}

/** Repo-relative target of an import, or null when it leaves the repo. */
function resolveSpecifier(file, specifier) {
  if (specifier.startsWith("@/")) return specifier.slice(2);
  if (!specifier.startsWith(".")) return null;
  return relative(root, resolve(root, join(file, ".."), specifier));
}

const owningModule = (path) => /^src\/modules\/([^/]+)\//u.exec(path)?.[1];

async function main() {
  const files = (await Promise.all(scanned.map(collect))).flat().sort();
  const problems = [];

  for (const file of files) {
    const source = await readFile(join(root, file), "utf8");
    const importer = owningModule(file);

    // Rule 1 — the public index exposes types only.
    if (
      /^src\/modules\/[^/]+\/index\.ts$/u.test(file) &&
      valueExport.test(source)
    ) {
      problems.push(
        `${file}: a Module index exports a value. Export types only.`,
      );
    }

    for (const [, specifier] of source.matchAll(importSpecifier)) {
      // Rule 4 — a Module stays free of the web framework.
      if (
        importer !== undefined &&
        /^(next|react|react-dom)(\/|$)/u.test(specifier)
      ) {
        problems.push(
          `${file}: Module "${importer}" imports "${specifier}". Modules hold no framework code.`,
        );
        continue;
      }

      const target = resolveSpecifier(file, specifier);
      if (target === null) continue;

      // Rule 1 — the hidden Implementation is reachable from its own Module
      // and from the composition root, and nowhere else.
      const owner = /^src\/modules\/([^/]+)\/implementation\//u.exec(
        target,
      )?.[1];
      if (
        owner !== undefined &&
        owner !== importer &&
        !file.startsWith("src/composition/")
      ) {
        problems.push(
          `${file}: reaches into the "${owner}" Implementation. Use its public Interface.`,
        );
      }

      // Rule 2 — cross-Module access goes through the public index.
      const targetModule = owningModule(`${target}/`);
      if (
        importer !== undefined &&
        targetModule !== undefined &&
        targetModule !== importer &&
        target !== `src/modules/${targetModule}/index`
      ) {
        problems.push(
          `${file}: reads inside Module "${targetModule}". Import its index instead.`,
        );
      }

      // Rule 4 — a Module never depends on an Adapter.
      if (importer !== undefined && target.startsWith("app/")) {
        problems.push(
          `${file}: Module "${importer}" imports the web Adapter layer. The dependency runs the other way.`,
        );
      }
    }
  }

  if (problems.length > 0) {
    for (const problem of problems) console.error(`error  ${problem}`);
    process.exitCode = 1;
    return;
  }

  console.log(`${files.length} file(s) respect the Module boundary`);
}

await main();
