import { readdirSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { join } from "node:path";
import { spawnSync } from "node:child_process";

const root = fileURLToPath(new URL("../", import.meta.url));
const [mode, number, ...extra] = process.argv.slice(2);
if (
  !["test", "demo"].includes(mode ?? "") ||
  extra.length ||
  (number && !/^\d{3}$/.test(number))
) {
  console.error("Usage: npm test -- [001] OR npm run lab -- [001]");
  process.exit(2);
}
const directories = readdirSync(root, { withFileTypes: true })
  .filter(
    (d) =>
      d.isDirectory() &&
      /^\d{3}-/.test(d.name) &&
      (!number || d.name.startsWith(`${number}-`)),
  )
  .map((d) => d.name)
  .sort();
if (!directories.length) {
  console.error(`Exercise ${number} is not available yet.`);
  process.exit(2);
}
const groups =
  mode === "test"
    ? [["--test", ...directories.map((d) => join(root, d, "lab.test.ts"))]]
    : directories.map((d) => [join(root, d, "demo.ts")]);
for (const args of groups) {
  const result = spawnSync(process.execPath, args, {
    cwd: root,
    stdio: "inherit",
  });
  if (result.error) console.error(result.error.message);
  if (result.status !== 0) process.exit(result.status ?? 1);
}
