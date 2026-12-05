import { requireCondition as ensure } from "../../shared/validation.ts";
export type Input = {
  initialFocus: string;
  actions: (
    | { type: "open"; trigger: string; first: string }
    | { type: "close" }
  )[];
};
export function run(i: Input) {
  const stack: string[] = [];
  let focus = i.initialFocus;
  for (const a of i.actions) {
    if (a.type === "open") {
      stack.push(a.trigger);
      focus = a.first;
    } else {
      ensure(stack.length > 0, "No open dialog");
      focus = stack.pop()!;
    }
  }
  return { focus, open: stack.length };
}
