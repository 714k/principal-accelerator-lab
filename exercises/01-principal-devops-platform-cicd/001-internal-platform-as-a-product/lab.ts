export type Version = "v1" | "v2";
export type Request = {
  service: string;
  team: string;
  version: Version;
  quota: number;
};
export type Queue = Request & { queueName: string; deadLetterQueue?: string };
export type Inventory = Record<string, Queue>;
export type QuotaException = {
  service: string;
  version: Version;
  approvedMaximum: number;
  approver: string;
  reason: string;
  expiresAt: string;
};
export type ProvisionOptions = {
  exception?: QuotaException;
  now?: () => number;
};
const owners: Record<string, string> = {
  checkout: "team-a",
  billing: "team-b",
};

// Runtime validation is required even when callers use TypeScript.
export function provision(
  inventory: Inventory,
  input: unknown,
  options: ProvisionOptions = {},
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
  let approvedMax = max;
  if (options.exception !== undefined) {
    const e = options.exception;
    const expiration = typeof e.expiresAt === "string" ? Date.parse(e.expiresAt) : NaN;
    if (
      e.service !== r.service || e.version !== r.version ||
      !Number.isSafeInteger(e.approvedMaximum) || e.approvedMaximum <= max ||
      typeof e.approver !== "string" || !e.approver.trim() ||
      typeof e.reason !== "string" || !e.reason.trim() ||
      typeof e.expiresAt !== "string" || !Number.isFinite(expiration) ||
      (options.now ?? Date.now)() >= expiration
    ) throw new Error("Invalid or expired quota exception");
    approvedMax = e.approvedMaximum;
  }
  if (
    typeof r.quota !== "number" ||
    !Number.isSafeInteger(r.quota) ||
    r.quota < 1 ||
    r.quota > approvedMax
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

export function validateInventory(input: unknown): Inventory {
  if (!input || typeof input !== "object" || Array.isArray(input))
    throw new Error("Invalid inventory");
  const result: Inventory = {};
  for (const [key, value] of Object.entries(input)) {
    if (!Object.hasOwn(owners, key) || !value || typeof value !== "object" || Array.isArray(value))
      throw new Error("Invalid inventory");
    const q = value as Record<string, unknown>;
    const expectedFields = q.version === "v2"
      ? ["service", "team", "version", "quota", "queueName", "deadLetterQueue"]
      : ["service", "team", "version", "quota", "queueName"];
    if (Object.keys(q).length !== expectedFields.length ||
      Object.keys(q).some(field => !expectedFields.includes(field)) ||
      q.service !== key || q.team !== owners[key] ||
      (q.version !== "v1" && q.version !== "v2") ||
      !Number.isSafeInteger(q.quota) || (q.quota as number) < 1 ||
      q.queueName !== `${key}-queue` ||
      (q.version === "v2" && q.deadLetterQueue !== `${key}-dlq`))
      throw new Error("Invalid inventory");
    result[key] = q as Queue;
  }
  return result;
}

export type Drift = {
  missingQueues: string[];
  unexpectedQueues: string[];
  changedQuotas: { service: string; desired: number; observed: number }[];
};

export function compareInventory(desired: Inventory, observed: Inventory): Drift {
  const names = (inventory: Inventory) => new Set(Object.values(inventory).flatMap(q =>
    q.deadLetterQueue ? [q.queueName, q.deadLetterQueue] : [q.queueName]));
  const wanted = names(desired);
  const actual = names(observed);
  return {
    missingQueues: [...wanted].filter(name => !actual.has(name)).sort(),
    unexpectedQueues: [...actual].filter(name => !wanted.has(name)).sort(),
    changedQuotas: Object.keys(desired).filter(service =>
      observed[service] && observed[service].quota !== desired[service]?.quota)
      .map(service => ({ service, desired: desired[service]!.quota, observed: observed[service]!.quota }))
      .sort((a, b) => a.service.localeCompare(b.service)),
  };
}
