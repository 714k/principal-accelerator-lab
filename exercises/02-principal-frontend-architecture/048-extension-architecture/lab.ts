export type Input = {
  host: number;
  extensions: { name: string; api: number; throws: boolean }[];
};
export async function run(i: Input) {
  return Promise.all(
    i.extensions.map(async (e) => {
      if (e.api !== i.host) return { name: e.name, state: "incompatible" };
      try {
        await (async () => {
          if (e.throws) throw new Error("init");
        })();
        return { name: e.name, state: "ready" };
      } catch {
        return { name: e.name, state: "failed" };
      }
    }),
  );
}
