import { integer } from "../../shared/validation.ts";
export type Input = {
  slots: number;
  jobs: { id: string; team: string; trusted: boolean; needsSecret: boolean }[];
};
export function run(i: Input) {
  integer(i.slots, "slots");
  const denied = i.jobs
    .filter((j) => j.needsSecret && !j.trusted)
    .map((j) => j.id);
  const eligible = i.jobs.filter((j) => !denied.includes(j.id));
  const teams = [...new Set(eligible.map((j) => j.team))];
  const queues = teams.map((t) => eligible.filter((j) => j.team === t));
  const scheduled: string[] = [];
  while (scheduled.length < i.slots && queues.some((q) => q.length))
    for (const q of queues) {
      if (scheduled.length === i.slots) break;
      const job = q.shift();
      if (job) scheduled.push(job.id);
    }
  return { scheduled, denied };
}
