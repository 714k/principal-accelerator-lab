import { integer } from "../../shared/validation.ts";
export type Input = {
  events: { id: string; service: string; sequence: number; delta: number }[];
};
export function run(i: Input) {
  const inbox = new Map<string, string>();
  const state = new Map<string, { sequence: number; value: number }>();
  const quarantine: string[] = [];
  for (const e of i.events) {
    integer(e.sequence, "sequence", 1);
    integer(e.delta, "delta");
    const encoded = JSON.stringify(e);
    if (inbox.has(e.id)) {
      if (inbox.get(e.id) !== encoded) quarantine.push(e.id + ":conflict");
      continue;
    }
    const prior = state.get(e.service) ?? { sequence: 0, value: 0 };
    if (e.sequence !== prior.sequence + 1) {
      quarantine.push(e.id + ":gap");
      continue;
    }
    state.set(e.service, {
      sequence: e.sequence,
      value: prior.value + e.delta,
    });
    inbox.set(e.id, encoded);
  }
  return { state: Object.fromEntries(state), quarantine };
}
