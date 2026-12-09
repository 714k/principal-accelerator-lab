import { requireCondition as ensure } from "../../shared/validation.ts";
export type Input = { chunks: string[]; blockedMarker: string };
export function run(i: Input) {
  ensure(i.blockedMarker.length > 0, "Empty policy marker");
  let emitted = "";
  let stopped = false;
  for (const chunk of i.chunks) {
    const accumulated = emitted + chunk;
    if (accumulated.includes(i.blockedMarker)) {
      stopped = true;
      break;
    }
    emitted = accumulated;
  }
  return {
    emitted,
    stopped,
    violationEmitted: emitted.includes(i.blockedMarker),
  };
}
