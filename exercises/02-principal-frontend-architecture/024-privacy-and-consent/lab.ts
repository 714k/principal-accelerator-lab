export type Input = {
  initial: boolean;
  actions: (
    | { type: "event"; name: string }
    | { type: "grant" }
    | { type: "revoke" }
  )[];
};
export function run(i: Input) {
  let consent = i.initial;
  let queue: string[] = [];
  let discarded = 0;
  for (const a of i.actions) {
    if (a.type === "grant") consent = true;
    else if (a.type === "revoke") {
      consent = false;
      discarded += queue.length;
      queue = [];
    } else if (consent) queue.push(a.name);
    else discarded++;
  }
  return { consent, queue, discarded };
}
