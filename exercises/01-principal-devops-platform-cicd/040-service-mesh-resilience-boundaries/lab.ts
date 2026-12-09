import { integer } from "../../shared/validation.ts";
export type Input = {
  requests: number;
  appAttempts: number;
  meshAttempts: number;
  capacity: number;
};
export function run(i: Input) {
  integer(i.requests, "requests");
  integer(i.appAttempts, "application attempts", 1);
  integer(i.meshAttempts, "mesh attempts", 1);
  integer(i.capacity, "capacity");
  const attempts = i.requests * i.appAttempts * i.meshAttempts;
  return {
    attempts,
    amplification: i.appAttempts * i.meshAttempts,
    overload: Math.max(0, attempts - i.capacity),
  };
}
