export type Version = "v1" | "v2";
export type Request = {
  service: string;
  team: string;
  version: Version;
  quota: number;
};
export type Queue = Request & { queueName: string; deadLetterQueue?: string };
export type Inventory = Record<string, Queue>;
const owners: Record<string, string> = {
  checkout: "team-a",
  billing: "team-b",
};

// Runtime validation is required even when callers use TypeScript.
export function provision(
  inventory: Inventory,
  input: unknown,
): { inventory: Inventory; action: string } {
  if (!input || typeof input !== "object" || Array.isArray(input))
    throw new Error("Invalid request");
  const r = input as Record<string, unknown>;
  if (
    Object.keys(r).some(
      (k) => !["service", "team", "version", "quota"].includes(k),
    )
  )
    throw new Error("Unknown field");
  if (
    typeof r.service !== "string" ||
    !Object.hasOwn(owners, r.service) ||
    owners[r.service] !== r.team
  ) {
    throw new Error("Ownership denied");
  }
  if (r.version !== "v1" && r.version !== "v2")
    throw new Error("Unsupported version");
  const max = r.version === "v1" ? 10 : 20;
  if (
    typeof r.quota !== "number" ||
    !Number.isInteger(r.quota) ||
    r.quota < 1 ||
    r.quota > max
  ) {
    throw new Error("Quota exceeded or invalid");
  }
  const queue: Queue = {
    service: r.service,
    team: r.team as string,
    version: r.version,
    quota: r.quota,
    queueName: `${r.service}-queue`,
    ...(r.version === "v2" ? { deadLetterQueue: `${r.service}-dlq` } : {}),
  };
  const unchanged =
    JSON.stringify(inventory[r.service]) === JSON.stringify(queue);
  return {
    inventory: { ...inventory, [r.service]: queue },
    action: unchanged ? "unchanged" : "provisioned",
  };
}
