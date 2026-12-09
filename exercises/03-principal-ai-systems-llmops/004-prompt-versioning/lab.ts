import { requireCondition as ensure } from "../../shared/validation.ts";
export type Input = {
  template: string;
  required: string[];
  values: Record<string, string>;
};
export function run(i: Input) {
  const variables = [...i.template.matchAll(/\{\{([a-z_]+)\}\}/g)].map(
    (m) => m[1]!,
  );
  ensure(
    i.required.every((v) => variables.includes(v)),
    "Removed required placeholder",
  );
  ensure(
    variables.every((v) => Object.hasOwn(i.values, v)),
    "Missing variable",
  );
  return i.template.replace(
    /\{\{([a-z_]+)\}\}/g,
    (_, name: string) => i.values[name]!,
  );
}
