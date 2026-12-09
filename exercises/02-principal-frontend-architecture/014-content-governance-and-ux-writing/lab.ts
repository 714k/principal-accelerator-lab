export type Input = {
  candidate: Record<string, unknown>;
  required: string[];
  previous: Record<string, string>;
};
export function run(i: Input) {
  const invalid = i.required.filter(
    (k) =>
      !Object.hasOwn(i.candidate, k) ||
      typeof i.candidate[k] !== "string" ||
      !(i.candidate[k] as string).trim() ||
      /[<>]/.test(i.candidate[k] as string),
  );
  return {
    accepted: !invalid.length,
    invalid,
    content: !invalid.length ? { ...i.candidate } : { ...i.previous },
  };
}
