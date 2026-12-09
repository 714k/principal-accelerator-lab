export type Input = {
  required: string[];
  providers: { name: string; quota: number; capabilities: string[] }[];
};
export function run(i: Input) {
  const provider = i.providers.find(
    (p) => p.quota > 0 && i.required.every((c) => p.capabilities.includes(c)),
  );
  return {
    route: provider?.name ?? null,
    state: provider ? "available" : "degraded",
  };
}
