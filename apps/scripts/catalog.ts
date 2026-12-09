import assert from "node:assert/strict";
import { access, readFile, readdir } from "node:fs/promises";
import { dirname, join, resolve, sep } from "node:path";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("../", import.meta.url));
const track = resolve(root, "..", "exercises");
const catalog = JSON.parse(await readFile(join(root, "apps.json"), "utf8"));
const areas = ["staff", "platform", "ai-product"];
const areaDirectories = {
  staff: "02-staff",
  platform: "01-platform",
  "ai-product": "03-ai-product",
};
const milestones = [
  "01-foundations.md",
  "02-contracts-and-control.md",
  "03-data-and-delivery.md",
  "04-retrieval-and-isolation.md",
  "05-recovery-and-governance.md",
];
assert.deepEqual(Object.keys(catalog.areas), areas);
assert.equal(catalog.apps.length, 15);

const tracker = (await readFile(join(root, "TRACKER.csv"), "utf8")).trim().split("\n");
assert.equal(tracker.shift(), "wave,area,app,path,status,evidence");
assert.equal(tracker.length, 15);
const ids = new Set();
const ports = new Set();
for (const app of catalog.apps) {
  assert.ok(areas.includes(app.area));
  assert.ok(Number.isInteger(app.wave) && app.wave >= 1 && app.wave <= 5);
  assert.ok(Number.isInteger(app.port) && app.port > 1024 && app.port < 65536);
  assert.ok(!ids.has(app.id), `Duplicate app ${app.id}`);
  assert.ok(!ports.has(app.port), `Duplicate port ${app.port}`);
  ids.add(app.id);
  ports.add(app.port);
  for (const key of ["title", "purpose", "failure", "recovery", "proof"])
    assert.ok(typeof app[key] === "string" && app[key].trim(), `${app.id}: ${key}`);
  assert.ok(app.deliverables.length >= 3 && app.exercises.length >= 3, app.id);
  for (const reference of app.exercises) {
    const [area, number] = reference.split("/");
    assert.ok(["01", "02", "03"].includes(area) && /^\d{3}$/.test(number), reference);
    const exerciseArea = [
      "01-principal-devops-platform-cicd",
      "02-principal-frontend-architecture",
      "03-principal-ai-systems-llmops",
    ][Number(area) - 1];
    const folder = (await readdir(join(track, exerciseArea))).find(name => name.startsWith(`${number}-`));
    assert.ok(folder, `${app.id}: missing ${reference}`);
  }

  const folder = join(root, areaDirectories[app.area], app.id);
  const pkg = JSON.parse(await readFile(join(folder, "package.json"), "utf8"));
  assert.equal(pkg.name, `@principal-lab/${app.area}-${app.id}`);
  assert.equal(pkg.scripts.start, "node src/server.ts");
  assert.equal(pkg.scripts.check, "node --check src/server.ts");
  const sourcePath = join(folder, "src", "server.ts");
  const source = await readFile(sourcePath, "utf8");
  assert.ok(source.includes(`"id":"${app.id}"`) && source.includes(`?? ${app.port}`), app.id);
  for (const [, specifier] of source.matchAll(/\bfrom ["'](\.[^"']+)["']/g)) {
    assert.ok(resolve(dirname(sourcePath), specifier).startsWith(folder + sep), `${app.id}: cross-app import`);
  }
  const readme = await readFile(join(folder, "README.md"), "utf8");
  for (const text of [app.title, app.purpose, app.failure, app.recovery, app.proof])
    assert.ok(readme.includes(text), `${app.id}: missing README detail`);
  assert.ok(readme.includes("[Global milestone]"), `${app.id}: missing milestone link`);
  assert.ok(readme.includes("[step-by-step guide](BUILD.md)"), `${app.id}: missing build guide link`);
  const build = await readFile(join(folder, "BUILD.md"), "utf8");
  for (const heading of ["## Preparation", "## Implementation order", "## Completion"])
    assert.ok(build.includes(heading), `${app.id}: missing ${heading}`);
  for (const step of ["Contracts and cases", "First usable feature", "Tools and tests", "Failure and recovery", "Final verification"])
    assert.ok(build.includes(step), `${app.id}: missing build step ${step}`);
  assert.ok(build.includes(app.proof) && build.includes("[General sequence](../../WORKFLOW.md)"));
  const row = tracker.find(line => line.split(",")[2] === app.id);
  assert.ok(row, `${app.id}: missing tracker row`);
  const [wave, area, id, path, status, evidence] = row.split(",");
  assert.equal(Number(wave), app.wave);
  assert.equal(area, app.area);
  assert.equal(id, app.id);
  assert.equal(path, `apps/${areaDirectories[app.area]}/${app.id}`);
  assert.ok(["scaffolded", "in_progress", "done"].includes(status));
  if (status === "done") {
    assert.ok(evidence, `${app.id}: done without evidence`);
    await access(resolve(root, "..", evidence));
  }
  if (process.argv.includes("--check")) {
    const result = spawnSync(process.execPath, ["--check", "src/server.ts"], {
      cwd: folder,
      encoding: "utf8",
    });
    assert.equal(result.status, 0, `${app.id}: ${result.stderr}`);
  }
}

for (const area of areas) {
  assert.equal(catalog.apps.filter(app => app.area === area).length, 5);
  await access(join(root, areaDirectories[area], "README.md"));
}
for (const [index, name] of milestones.entries()) {
  const text = await readFile(join(root, "milestones", name), "utf8");
  const apps = catalog.apps.filter(app => app.wave === index + 1);
  assert.equal(apps.length, 3);
  assert.deepEqual(apps.map(app => app.area).sort(), [...areas].sort());
  for (const app of apps) {
    assert.ok(text.includes(`../${areaDirectories[app.area]}/${app.id}/README.md`));
    assert.ok(text.includes(`../${areaDirectories[app.area]}/${app.id}/BUILD.md`));
  }
}
await access(join(root, "README.md"));
await access(join(root, "milestones", "README.md"));
await access(join(root, "WORKFLOW.md"));
console.log(`Validated ${catalog.apps.length} independent TypeScript/Node.js app scaffolds and ${milestones.length} milestones.`);
