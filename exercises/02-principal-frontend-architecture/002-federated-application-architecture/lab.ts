export type Input = { modules: { name: string; fails: boolean }[] };
export async function run(i: Input) {
  return Promise.all(
    i.modules.map(async (m) => {
      try {
        const load = async () => {
          if (m.fails) throw new Error("Unavailable");
          return m.name + ":ready";
        };
        return await load();
      } catch {
        return m.name + ":fallback";
      }
    }),
  );
}
