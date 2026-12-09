export type Kind = "string" | "number" | "boolean";
export type Contract = Record<string, { type: Kind; required: boolean }>;
export type Consumer = { name: string; required: Record<string, Kind> };
export function compatibility(
  provider: Contract,
  consumers: Consumer[],
): string[] {
  return consumers.flatMap((consumer) =>
    Object.entries(consumer.required).flatMap(([key, kind]) => {
      const field = Object.hasOwn(provider, key) ? provider[key] : undefined;
      return !field || !field.required || field.type !== kind
        ? [`${consumer.name}:${key}`]
        : [];
    }),
  );
}
export function validateResponse(contract: Contract, value: unknown): boolean {
  if (!value || typeof value !== "object" || Array.isArray(value)) return false;
  const body = value as Record<string, unknown>;
  return Object.entries(contract).every(([key, field]) => {
    if (!Object.hasOwn(body, key)) return !field.required;
    return (
      typeof body[key] === field.type &&
      (field.type !== "number" || Number.isFinite(body[key]))
    );
  });
}
export const v1: Contract = {
  queueName: { type: "string", required: true },
  quota: { type: "number", required: true },
};
export const v2: Contract = {
  ...v1,
  deadLetterQueue: { type: "string", required: true },
};
export const consumers: Consumer[] = [
  { name: "billing", required: { queueName: "string" } },
  { name: "checkout", required: { queueName: "string", quota: "number" } },
];
