import { requireCondition as ensure } from "../../shared/validation.ts";
export type Input = {
  accepted: string[];
  consumers: Record<string, string>;
  retire: string;
};
export function run(i: Input) {
  ensure(
    Object.values(i.consumers).every((v) => i.accepted.includes(v)),
    "Consumer cannot authenticate",
  );
  const blockers = Object.entries(i.consumers)
    .filter(([, v]) => v === i.retire)
    .map(([s]) => s)
    .sort();
  return {
    blockers,
    accepted: blockers.length
      ? [...i.accepted]
      : i.accepted.filter((v) => v !== i.retire),
  };
}
