import assert from "node:assert/strict";
import { access, mkdir, readFile, readdir, writeFile } from "node:fs/promises";
import { resolve, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("../", import.meta.url));
const track = resolve(root, "..");
const { capstones } = JSON.parse(await readFile(join(root, "capstones.json"), "utf8"));
const required = JSON.parse(await readFile(join(root, "required-tools.json"), "utf8"));
const areas = {
  "01": "01-principal-devops-platform-cicd",
  "02": "02-principal-frontend-architecture",
  "03": "03-principal-ai-systems-llmops",
};
assert.equal(capstones.length, 9);
const ids = new Set();
const covered = new Set(capstones.flatMap(c => c.tools));
const requiredNames = new Set(Object.values(required).flat());
for (const name of requiredNames) assert.ok(covered.has(name), `No capstone covers ${name}`);
assert.ok(requiredNames.size >= 100, "Required stack inventory is unexpectedly small");
const trackerRows = (await readFile(join(root, "TRACKER.csv"), "utf8")).trim().split("\n");
assert.equal(trackerRows.shift(), "id,path,status,evidence");
assert.equal(trackerRows.length, capstones.length);

async function prerequisiteLink(reference) {
  const [area, number] = reference.split("/");
  assert.ok(area && number && Object.hasOwn(areas, area));
  const names = await readdir(join(track, areas[area]));
  const dir = names.find(name => name.startsWith(`${number}-`));
  assert.ok(dir, `Unknown prerequisite ${reference}`);
  return `[${reference}](../../${areas[area]}/${dir}/README.md)`;
}

for (const [index, c] of capstones.entries()) {
  assert.equal(c.id, String(index + 1).padStart(3, "0"));
  assert.ok(!ids.has(c.id));
  ids.add(c.id);
  for (const field of ["slug", "title", "objective", "failure", "recovery", "expected"])
    assert.ok(typeof c[field] === "string" && c[field].trim(), `${c.id}: ${field}`);
  for (const field of ["stack", "tools", "build", "prerequisites"])
    assert.ok(Array.isArray(c[field]) && c[field].length >= 2, `${c.id}: ${field}`);
  const links = await Promise.all(c.prerequisites.map(prerequisiteLink));
  const folder = join(root, `${c.id}-${c.slug}`);
  let currentSpec;
  let readme = `# ${c.id}. ${c.title}\n\n- **Track:** Staff stack integration capstone\n- **Status:** pending; no implementation or evidence is supplied\n- **Prerequisites:** ${links.join(" · ")}\n\n## Purpose\n\n${c.objective}\n\n## Required tools\n\n${c.tools.map(tool => `- ${tool}`).join("\n")}\n\nEvery listed item requires a concrete command or reviewed artifact in [SPEC.md](SPEC.md); naming it is insufficient. Local containers, fixtures and test accounts keep the exercise reproducible. Commands shown below validate the catalog, not your implementation.\n\n## Build\n\n${c.build.map((task, i) => `${i + 1}. ${task}`).join("\n")}\n\nCreate the implementation under this exercise directory. Add scripts or a Makefile that a second engineer can run from a fresh checkout. Keep secrets and private data out of the repository.\n\n## Failure and recovery\n\n- **Inject:** ${c.failure}\n- **Recover:** ${c.recovery}\n\n## Expected result\n\n${c.expected}\n\n## Verification and evidence\n\nFrom the repository root, verify the catalog first:\n\n\`\`\`bash\nnpm ci\nnpm run validate\n\`\`\`\n\nThen run the commands you created for this capstone. Save tool versions, exact inputs, commands, observation windows, passing output, failing output and recovery output in an \`evidence/\` directory. Complete [SPEC.md](SPEC.md) with owners, budgets, alternatives and links to those files. A README or fixture alone does not meet the acceptance criteria.\n\n[Capstone index](../README.md) · [TypeScript track](../../README.md)\n`;
  readme = readme.replace("## Required tools\n\n", `## Stack\n\n${c.stack.map(item => `- ${item}`).join("\n")}\n\n## Tools\n\n`);
  const spec = `# ${c.id}. ${c.title} — acceptance record\n\n**Status:** open. Fill this record with observed evidence; do not copy expected text as a result.\n\n## Required-tool evidence\n\nRecord a version and command for software; for a skill such as review or mentoring, link the reviewed artifact and participant feedback. Mark a row done only after inspecting the actual output.\n\n| Tool or skill | Command or reviewed artifact | Observed result / evidence | Status |\n| --- | --- | --- | --- |\n${c.tools.map(tool => `| ${tool} | pending | pending | open |`).join("\n")}\n\n## Acceptance matrix\n\n| Criterion | Command and observed result | Evidence | Status |\n| --- | --- | --- | --- |\n| Every required tool was exercised at its stated boundary; versions recorded. | pending | pending | open |\n| Build tasks run from a fresh checkout with documented setup. | pending | pending | open |\n| Injected failure is detected without crossing an ownership, security or data boundary. | pending | pending | open |\n| Recovery passes the same workload and retains compatible consumer behavior. | pending | pending | open |\n| Numeric correctness, latency, error and cost budgets have units and observation windows. | pending | pending | open |\n| Owners, alternatives, rollout, rollback and residual risks are reviewed. | pending | pending | open |\n\n## Decision log\n\n- Environment and tool versions: pending.\n- Date, participants and owners: pending.\n- Inputs, commands and observation windows: pending.\n- Baseline and expected result: ${c.expected}\n- Injected failure and blast radius: ${c.failure}\n- Recovery and rollback trigger: ${c.recovery}\n- Measured budgets and trade-offs: pending.\n- Decision, limitations and follow-up: pending.\n\n[Exercise](README.md)\n`;
  if (process.argv.includes("--write")) {
    try {
      await access(join(folder, "README.md"));
      throw new Error(`Refusing to overwrite existing capstone ${c.id}`);
    } catch (error) {
      if (!error || typeof error !== "object" || error.code !== "ENOENT") throw error;
    }
    await mkdir(folder, { recursive: true });
    await writeFile(join(folder, "README.md"), readme);
    await writeFile(join(folder, "SPEC.md"), spec);
    currentSpec = spec;
  } else {
    const currentReadme = await readFile(join(folder, "README.md"), "utf8");
    for (const heading of ["## Purpose", "## Stack", "## Tools", "## Build", "## Failure and recovery", "## Expected result", "## Verification and evidence"])
      assert.ok(currentReadme.includes(heading), `README missing section: ${c.id} ${heading}`);
    for (const item of c.stack) assert.ok(currentReadme.includes(`- ${item}\n`), `README missing stack item: ${c.id} ${item}`);
    for (const tool of c.tools) assert.ok(currentReadme.includes(`- ${tool}\n`), `README missing tool: ${c.id} ${tool}`);
    currentSpec = await readFile(join(folder, "SPEC.md"), "utf8");
    for (const tool of c.tools) assert.ok(currentSpec.includes(`| ${tool} |`), `SPEC missing tool: ${c.id} ${tool}`);
    assert.ok(currentSpec.includes("## Acceptance matrix"), `SPEC missing acceptance: ${c.id}`);
  }
  const [rowId, rowPath, status, evidence] = trackerRows[index].split(",");
  assert.equal(rowId, c.id);
  assert.equal(rowPath, `typescript-nodejs/04-staff-stack-capstones/${c.id}-${c.slug}`);
  assert.ok(["pending", "in_progress", "done"].includes(status));
  if (status === "done") {
    assert.ok(evidence, `Completed capstone lacks evidence: ${c.id}`);
    await access(resolve(track, "..", evidence));
    const toolSection = currentSpec.split("## Required-tool evidence\n")[1]?.split("\n## Acceptance matrix")[0];
    const acceptanceSection = currentSpec.split("## Acceptance matrix\n")[1]?.split("\n## Decision log")[0];
    assert.ok(toolSection && acceptanceSection, `Missing completion sections: ${c.id}`);
    for (const tool of c.tools) {
      const row = toolSection.split("\n").find(line => line.startsWith(`| ${tool} |`));
      assert.ok(row?.trimEnd().endsWith("| done |") && !row.includes("| pending |"), `Open tool evidence: ${c.id} ${tool}`);
    }
    const criteria = acceptanceSection.split("\n").filter(line => line.startsWith("| ") && !line.startsWith("| ---") && !line.startsWith("| Criterion"));
    assert.equal(criteria.length, 6);
    assert.ok(criteria.every(row => row.trimEnd().endsWith("| done |") && !row.includes("| pending |")), `Open acceptance criterion: ${c.id}`);
  }
}
console.log(`${process.argv.includes("--write") ? "Generated" : "Verified"} ${capstones.length} staff stack capstones covering ${requiredNames.size} named tools/skills`);
