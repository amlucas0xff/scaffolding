#!/usr/bin/env node
// Generates the Module tree from the contracts in
// docs/architecture/module-contracts/.
//
// The contract is the only source of truth. There is no second manifest.
//
//   node tools/scaffold-modules.mjs --write   generate what is missing
//   node tools/scaffold-modules.mjs --check   verify contracts against the tree
//
// --write never overwrites an existing file.

import { existsSync } from "node:fs";
import { mkdir, readdir, readFile, writeFile } from "node:fs/promises";
import { dirname, join, resolve } from "node:path";

const root = resolve(import.meta.dirname, "..");
const contractsDir = join(root, "docs/architecture/module-contracts");
const templatesDir = join(root, "templates/deep-module");

const INTERFACE_LINE = /^-\s+\*\*Interface pública:\*\*\s+(\S+)\s*$/mu;
const OPERATIONS_LINE = /^-\s+\*\*Operações:\*\*\s+(.+?)\s*$/mu;

const pascal = (slug) =>
  slug
    .split("-")
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join("");

const title = (slug) =>
  slug
    .split("-")
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(" ");

/** Reads every contract and fails loudly on a malformed one. */
async function readContracts() {
  const files = (await readdir(contractsDir))
    .filter((name) => name.endsWith(".md"))
    .sort();

  return Promise.all(
    files.map(async (file) => {
      const slug = file.replace(/\.md$/u, "");
      const body = await readFile(join(contractsDir, file), "utf8");
      const interfaceName = INTERFACE_LINE.exec(body)?.[1];
      const operationList = OPERATIONS_LINE.exec(body)?.[1];

      if (interfaceName === undefined || operationList === undefined) {
        throw new Error(
          `${file}: needs an "Interface pública" line and an "Operações" line. ` +
            "See docs/architecture/module-scaffold-pattern.md",
        );
      }

      const operations = operationList
        .split(",")
        .map((name) => name.trim())
        .filter((name) => name.length > 0);

      if (operations.length === 0) {
        throw new Error(`${file}: lists no operation`);
      }

      return { slug, file, interfaceName, operations };
    }),
  );
}

/** Builds every placeholder value for one Module. */
function placeholders({ slug, file, interfaceName, operations }) {
  const prefix = pascal(slug);
  const inputTypes = operations.map((op) => `${pascal(op)}Input`);
  const resultTypes = operations.map((op) => `${pascal(op)}Result`);

  return {
    MODULE_SLUG: slug,
    MODULE_TITLE: title(slug),
    TYPE_PREFIX: prefix,
    INTERFACE_NAME: interfaceName,
    CONTRACT_PATH: `docs/architecture/module-contracts/${file}`,
    OPERATION_TYPES: operations
      .flatMap((op) => [
        `export type ${pascal(op)}Input = never;`,
        `export type ${pascal(op)}Result = never;`,
      ])
      .join("\n"),
    OPERATION_MEMBERS: operations
      .map(
        (op) =>
          `  ${op}(input: ${pascal(op)}Input): Promise<${pascal(op)}Result>;`,
      )
      .join("\n"),
    TYPE_EXPORTS: [
      interfaceName,
      `${prefix}OutcomeCode`,
      ...inputTypes,
      ...resultTypes,
    ]
      .map((name) => `  ${name},`)
      .join("\n"),
    OPERATION_NAMES: operations.map((op) => `  "${op}",`).join("\n"),
  };
}

/** The artifacts one Module owns, and which template writes each one. */
function artifacts(slug) {
  return [
    [
      `src/modules/${slug}/${slug}-interface.ts`,
      "module-interface.ts.template",
    ],
    [`src/modules/${slug}/index.ts`, "public-index.ts.template"],
    [
      `src/modules/${slug}/implementation/${slug}-config.ts`,
      "module-config.ts.template",
    ],
    [
      `src/modules/${slug}/implementation/${slug}-dependencies.ts`,
      "module-dependencies.ts.template",
    ],
    [
      `src/modules/${slug}/implementation/create-${slug}-module.ts`,
      "create-module.ts.template",
    ],
    [
      `tests/contract/${slug}/${slug}-interface.test.ts`,
      "interface-contract.test.ts.template",
    ],
  ];
}

function fill(template, values) {
  return template.replace(/\{\{(\w+)\}\}/gu, (match, key) => {
    if (!(key in values)) {
      throw new Error(`template uses unknown placeholder ${match}`);
    }
    return values[key];
  });
}

async function write(contracts) {
  let created = 0;

  for (const contract of contracts) {
    const values = placeholders(contract);

    for (const [target, templateName] of artifacts(contract.slug)) {
      const path = join(root, target);
      if (existsSync(path)) continue;

      const template = await readFile(join(templatesDir, templateName), "utf8");
      await mkdir(dirname(path), { recursive: true });
      await writeFile(path, fill(template, values));
      console.log(`created ${target}`);
      created += 1;
    }
  }

  console.log(
    created === 0 ? "nothing to create" : `${created} file(s) created`,
  );
}

async function check(contracts) {
  const problems = [];

  for (const contract of contracts) {
    for (const [target] of artifacts(contract.slug)) {
      if (!existsSync(join(root, target))) {
        problems.push(
          `${contract.file}: missing ${target}. Run pnpm scaffold:modules`,
        );
      }
    }

    const interfacePath = join(
      root,
      `src/modules/${contract.slug}/${contract.slug}-interface.ts`,
    );
    if (!existsSync(interfacePath)) continue;

    const source = await readFile(interfacePath, "utf8");

    if (!source.includes(`type ${contract.interfaceName} =`)) {
      problems.push(
        `${contract.file}: declares ${contract.interfaceName}, but the Interface file does not`,
      );
    }

    for (const operation of contract.operations) {
      if (!new RegExp(`^\\s*${operation}\\s*\\(`, "mu").test(source)) {
        problems.push(
          `${contract.file}: operation "${operation}" is missing from ${contract.interfaceName}`,
        );
      }
    }
  }

  if (problems.length > 0) {
    for (const problem of problems) console.error(`error  ${problem}`);
    process.exitCode = 1;
    return;
  }

  console.log(`${contracts.length} contract(s) match the Module tree`);
}

const mode = process.argv[2];
const contracts = await readContracts();

if (mode === "--write") {
  await write(contracts);
} else if (mode === "--check") {
  await check(contracts);
} else {
  console.error("usage: scaffold-modules.mjs --write | --check");
  process.exitCode = 1;
}
