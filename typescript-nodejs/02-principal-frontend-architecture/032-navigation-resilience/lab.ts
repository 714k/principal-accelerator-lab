export type Input = { draft: string; attempts: boolean[] };
export async function run(i: Input) {
  const history: string[] = [];
  for (const succeeds of i.attempts) {
    try {
      const load = async () => {
        if (!succeeds) throw new Error("route failed");
        return "billing";
      };
      history.push(await load());
    } catch {
      history.push("local-fallback");
    }
  }
  return { draft: i.draft, history };
}
