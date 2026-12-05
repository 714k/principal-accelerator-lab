import { integer } from "../../shared/validation.ts";
export type Input = {
  arrivals: number[];
  downstream: number;
  perWorker: number;
  maxWorkers: number;
};
export function run(i: Input) {
  integer(i.downstream, "downstream", 1);
  integer(i.perWorker, "per worker", 1);
  integer(i.maxWorkers, "max workers", 1);
  let backlog = 0;
  return i.arrivals.map((arrival) => {
    integer(arrival, "arrivals");
    backlog += arrival;
    const workers = Math.min(
      i.maxWorkers,
      Math.ceil(backlog / i.perWorker),
      Math.ceil(i.downstream / i.perWorker),
    );
    const completed = Math.min(backlog, workers * i.perWorker, i.downstream);
    backlog -= completed;
    return { workers, completed, backlog };
  });
}
