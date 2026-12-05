export type Input = {
  provider: Record<string, unknown>;
  consumers: Record<string, Record<string, string>>;
};
export function run(i: Input) {
  return Object.entries(i.consumers)
    .flatMap(([consumer, fields]) =>
      Object.entries(fields)
        .filter(
          ([key, type]) =>
            !Object.hasOwn(i.provider, key) || typeof i.provider[key] !== type,
        )
        .map(([key]) => consumer + ":" + key),
    )
    .sort();
}
