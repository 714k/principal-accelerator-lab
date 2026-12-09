export type Input = {
  owner: string;
  workspace: string;
  now: number;
  memories: {
    id: string;
    owner: string;
    workspace: string;
    expires: number;
    text: string;
  }[];
};
export function run(i: Input) {
  return i.memories
    .filter(
      (m) =>
        m.owner === i.owner && m.workspace === i.workspace && m.expires > i.now,
    )
    .map((m) => ({ id: m.id, text: m.text }));
}
