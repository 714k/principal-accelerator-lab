export type Input = {
  claims: { fact: string; value: string; citation: string }[];
  evidence: Record<string, Record<string, string>>;
};
export function run(i: Input) {
  return i.claims.map((c) => {
    const source = Object.hasOwn(i.evidence, c.citation)
      ? i.evidence[c.citation]
      : undefined;
    return {
      fact: c.fact,
      status: !source
        ? "missing-citation"
        : Object.hasOwn(source, c.fact) && source[c.fact] === c.value
          ? "supported"
          : "unsupported",
    };
  });
}
