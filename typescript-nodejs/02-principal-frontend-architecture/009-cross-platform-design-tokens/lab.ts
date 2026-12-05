import { requireCondition as ensure } from "../../shared/validation.ts";
export type Input = { tokens: Record<string, string>; references: string[] };
export function run(i: Input) {
  const entries = i.references.map((k) => {
    ensure(
      /^[a-z][a-z-]*$/.test(k) && Object.hasOwn(i.tokens, k),
      "Unresolved token",
    );
    const v = i.tokens[k]!;
    ensure(/^#[0-9a-f]{6}$/i.test(v), "Invalid color");
    return [k, v] as const;
  });
  return {
    css: entries.map(([k, v]) => "--" + k + ":" + v + ";").join(""),
    native: Object.fromEntries(entries),
  };
}
