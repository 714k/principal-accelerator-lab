import { readFile, writeFile, rename, unlink } from "node:fs/promises";
import { dirname, basename, join } from "node:path";
import { randomUUID } from "node:crypto";
import { provision, validateInventory } from "./lab.ts";
import type { Inventory, ProvisionOptions } from "./lab.ts";

export async function loadInventory(path: string): Promise<Inventory> {
  try {
    return validateInventory(JSON.parse(await readFile(path, "utf8")));
  } catch (error) {
    if (error && typeof error === "object" && "code" in error && error.code === "ENOENT")
      return {};
    throw error;
  }
}

export async function provisionFile(
  path: string,
  input: unknown,
  options: ProvisionOptions = {},
): Promise<{ inventory: Inventory; action: string; writes: number }> {
  const inventory = await loadInventory(path);
  const result = provision(inventory, input, options);
  if (result.action === "unchanged") return { ...result, writes: 0 };
  const temporary = join(dirname(path), `.${basename(path)}.${randomUUID()}.tmp`);
  try {
    await writeFile(temporary, JSON.stringify(result.inventory, null, 2) + "\n", { flag: "wx" });
    await rename(temporary, path);
  } catch (error) {
    await unlink(temporary).catch(() => {});
    throw error;
  }
  return { ...result, writes: 1 };
}
