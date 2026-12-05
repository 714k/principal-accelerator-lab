import { requireCondition as ensure } from "../../shared/validation.ts";
export type Input = {
  focusables: string[];
  start: number;
  keys: ("Tab" | "Shift+Tab")[];
  trap: boolean;
};
export function run(i: Input) {
  ensure(
    i.focusables.length > 0 && i.start >= 0 && i.start < i.focusables.length,
    "Invalid initial focus",
  );
  let index = i.start;
  for (const key of i.keys) {
    index += key === "Tab" ? 1 : -1;
    if (i.trap) index = (index + i.focusables.length) % i.focusables.length;
    else if (index < 0 || index >= i.focusables.length) return "escaped";
  }
  return i.focusables[index]!;
}
