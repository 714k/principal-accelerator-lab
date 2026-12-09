import { mkdtemp, writeFile, readFile, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { backup, restore, startupOrder } from "./lab.ts";
import type { Backup } from "./lab.ts";
const directory = await mkdtemp(join(tmpdir(), "recovery-lab-"));
try {
  const snapshot = backup(
    [
      { id: "a", service: "checkout", value: 10 },
      { id: "b", service: "billing", value: 20 },
    ],
    1_000,
  );
  const file = join(directory, "backup.json");
  await writeFile(file, JSON.stringify(snapshot));
  const recovered = JSON.parse(await readFile(file, "utf8")) as Backup;
  console.log(
    JSON.stringify(
      {
        exercise: "006",
        restored: restore(recovered, 1_500, 1_000),
        startup: startupOrder({
          checkout: ["database"],
          billing: ["database"],
          database: [],
        }),
        modelBackupAgeMs: 500,
      },
      null,
      2,
    ),
  );
  try {
    restore({ ...recovered, payload: "[]" }, 1_500, 1_000);
  } catch (error) {
    console.log("Expected rejection:", (error as Error).message);
  }
} finally {
  await rm(directory, { recursive: true, force: true });
}
