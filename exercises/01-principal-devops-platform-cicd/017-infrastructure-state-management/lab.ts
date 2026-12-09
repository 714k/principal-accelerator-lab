import {
  integer,
  requireCondition as ensure,
} from "../../shared/validation.ts";
export type Input = {
  revision: number;
  expectedRevision: number;
  lockedBy: string;
  actor: string;
  state: string[];
  observed: string[];
};
export function run(i: Input) {
  integer(i.revision, "revision");
  ensure(i.actor.length > 0 && i.lockedBy === i.actor, "Lock denied");
  ensure(i.revision === i.expectedRevision, "Stale state");
  const imported = i.observed.filter((id) => !i.state.includes(id));
  return {
    revision: i.revision + 1,
    state: [...new Set([...i.state, ...i.observed])].sort(),
    imported: [...new Set(imported)].sort(),
  };
}
