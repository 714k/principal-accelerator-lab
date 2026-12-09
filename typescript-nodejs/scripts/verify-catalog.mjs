import assert from "node:assert/strict";
import { readdir, readFile, access } from "node:fs/promises";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const track = fileURLToPath(new URL("../", import.meta.url));
const root = resolve(track, "..");
const areas = [
  "01-principal-devops-platform-cicd",
  "02-principal-frontend-architecture",
  "03-principal-ai-systems-llmops",
];
const exists = async (path) => {
  await access(path);
};
// These trackers use one record per line; parse quoted titles and escaped quotes.
function csvLine(line) {
  const cells = [];
  let cell = "",
    quoted = false;
  for (let i = 0; i < line.length; i++) {
    const c = line[i];
    if (c === '"' && quoted && line[i + 1] === '"') {
      cell += '"';
      i++;
    } else if (c === '"') quoted = !quoted;
    else if (c === "," && !quoted) {
      cells.push(cell);
      cell = "";
    } else cell += c;
  }
  assert.equal(quoted, false, "Unclosed CSV quote");
  return [...cells, cell];
}
async function tracker(path, expected, prefix) {
  const [header, ...lines] = (await readFile(path, "utf8"))
    .trim()
    .split(/\r?\n/)
    .map(csvLine);
  assert.equal(lines.length, expected, path);
  const seen = new Set();
  for (const cells of lines) {
    assert.equal(cells.length, header.length, path);
    const row = Object.fromEntries(
      header.map((field, index) => [field, cells[index]]),
    );
    const key = `${row.area}/${row.number}`;
    assert.ok(!seen.has(key), `Duplicate tracker row ${key}`);
    seen.add(key);
    assert.ok(["pending", "in_progress", "done"].includes(row.status), key);
    assert.equal(row.path, `${prefix}/${row.area}/${row.number}-${row.slug}`);
    await exists(join(root, row.path, "README.md"));
    if (prefix === "typescript-nodejs") assert.equal(row.track, prefix);
  }
}

let exercises = 0,
  fixtures = 0;
let practicumText = "";
for (const area of areas) {
  const directory = join(track, area);
  const names = (await readdir(directory, { withFileTypes: true }))
    .filter((d) => d.isDirectory() && /^\d{3}-/.test(d.name))
    .map((d) => d.name)
    .sort();
  assert.equal(names.length, 50, area);
  for (const [index, name] of names.entries()) {
    assert.equal(name.slice(0, 3), String(index + 1).padStart(3, "0"));
    for (const file of [
      "README.md",
      "SPEC.md",
      "lab.ts",
      "demo.ts",
      "lab.test.ts",
    ])
      await exists(join(directory, name, file));
    const exerciseReadme = await readFile(join(directory, name, "README.md"), "utf8");
    const exerciseSpec = await readFile(join(directory, name, "SPEC.md"), "utf8");
    const practicum = area === areas[0] ? "Platform tool practicum" : "Tool practicum";
    assert.ok(
      exerciseReadme.includes(`## ${practicum}\n`),
      `${name}: missing ${practicum} in README`,
    );
    practicumText += exerciseReadme.split(`## ${practicum}\n`)[1].split("\n## Files and")[0] + "\n";
    assert.ok(
      new RegExp(`^## (?:\\d+\\. )?${practicum}$`, "m").test(exerciseSpec),
      `${name}: missing ${practicum} in SPEC`,
    );
    assert.equal(
      (exerciseSpec.match(new RegExp(`^\\| ${practicum}:.*\\| (?:open|in_progress|done) \\|$`, "gm")) ?? []).length,
      1,
      `${name}: expected one practicum acceptance row`,
    );
    for (const heading of ["Stack", "Tools"]) {
      const matches = exerciseReadme.match(new RegExp(`^## ${heading}$`, "gm")) ?? [];
      assert.equal(matches.length, 1, `${name}: expected one ${heading} section`);
      const content = exerciseReadme.split(`## ${heading}\n`)[1]?.split("\n## ")[0] ?? "";
      assert.ok(content.split("\n").filter(line => line.startsWith("- ")).length >= 2, `${name}: empty ${heading} section`);
    }
    const practice = exerciseReadme.match(/- \*\*Practice with:\*\* ([^\n]+?)\. Install any additional dependency needed for this checkpoint\./)?.[1];
    assert.ok(practice, `${name}: missing stack mastery tool`);
    assert.ok(exerciseReadme.includes(`- **Applied:** ${practice}.`), `${name}: Stack does not name the applied tool`);
    assert.ok(exerciseReadme.includes(`- **Hands-on tools:** ${practice}.`), `${name}: Tools does not name the applied tool`);
    await exists(join(root, "python", area, name, "README.md"));
    if (area !== areas[0] || index >= 10) {
      const { scenarios } = await import(
        pathToFileURL(join(directory, name, "fixtures.ts")).href
      );
      assert.ok(scenarios.length >= 4, `${name}: missing scenarios`);
      assert.equal(
        new Set(scenarios.map((s) => s.name)).size,
        scenarios.length,
        `${name}: duplicate scenario names`,
      );
      fixtures += scenarios.length;
    }
    exercises++;
  }
  await tracker(join(directory, "TRACKER.csv"), 50, "typescript-nodejs");
}
const coverage = JSON.parse(await readFile(join(track, "tool-coverage.json"), "utf8"));
const capstoneTools = JSON.parse(
  await readFile(join(track, "04-staff-stack-capstones", "required-tools.json"), "utf8"),
);
const namedTools = Object.values(coverage).filter(Array.isArray).flat();
assert.equal(new Set(namedTools).size, namedTools.length, "Duplicate tool coverage name");
const catalogText = `${practicumText}\n${Object.values(capstoneTools).flat().join("\n")}`;
for (const tool of namedTools) {
  const escaped = tool.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  assert.ok(
    new RegExp(`(^|[^A-Za-z0-9])${escaped}($|[^A-Za-z0-9])`, "im").test(catalogText),
    `Missing tool coverage: ${tool}`,
  );
}
await tracker(join(root, "python", "TRACKER.csv"), 150, "python");

async function markdown(directory) {
  const result = [];
  for (const entry of await readdir(directory, { withFileTypes: true })) {
    if (entry.name === "node_modules" || entry.name === ".git") continue;
    const path = join(directory, entry.name);
    if (entry.isDirectory()) result.push(...(await markdown(path)));
    else if (entry.name.endsWith(".md")) result.push(path);
  }
  return result;
}
let links = 0,
  commands = 0;
for (const file of await markdown(root)) {
  const text = await readFile(file, "utf8");
  for (const [, target] of text.matchAll(/\]\(([^)]+)\)/g)) {
    if (/^[a-z][a-z0-9+.-]*:/i.test(target) || target.startsWith("#")) continue;
    await exists(resolve(dirname(file), target.split("#")[0]));
    links++;
  }
  for (const [, path] of text.matchAll(
    /^cd ((?:python|typescript-nodejs)(?:\/[^\n]+)?)$/gm,
  )) {
    await exists(join(root, path));
    commands++;
  }
  assert.ok(
    !text.includes("01-principal-devops-platform-cicd/typescript-nodejs"),
    `Obsolete path in ${file}`,
  );
}
console.log(
  `Validated ${exercises} TypeScript exercises, ${namedTools.length} named tools, ${fixtures} new scenario fixtures, 300 tracker rows, ${links} local links and ${commands} setup paths.`,
);
