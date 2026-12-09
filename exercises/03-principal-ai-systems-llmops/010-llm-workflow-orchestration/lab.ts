import { mkdtemp, writeFile, readFile, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
export type Input = { validations: boolean[] };
export async function run(i: Input) {
  const directory = await mkdtemp(join(tmpdir(), "workflow-lab-"));
  let retrievals = 0,
    attempts = 0,
    complete = false;
  const file = join(directory, "checkpoint.json");
  try {
    for (const valid of i.validations) {
      if (complete) break;
      let saved: string;
      try {
        saved = await readFile(file, "utf8");
      } catch (e) {
        if ((e as NodeJS.ErrnoException).code !== "ENOENT") throw e;
        retrievals++;
        saved = JSON.stringify({ context: "authorized evidence" });
        await writeFile(file, saved);
      }
      JSON.parse(saved);
      attempts++;
      complete = valid;
    }
    return { retrievals, attempts, complete };
  } finally {
    await rm(directory, { recursive: true, force: true });
  }
}
