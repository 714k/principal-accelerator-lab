export type Input = {
  dependencies: { name: string; required: boolean; fails: boolean }[];
};
export async function run(i: Input) {
  const results = await Promise.all(
    i.dependencies.map(async (d) => {
      try {
        const fetch = async () => {
          if (d.fails) throw new Error("upstream");
          return d.name + "-data";
        };
        return { name: d.name, data: await fetch(), required: d.required };
      } catch {
        return { name: d.name, data: null, required: d.required };
      }
    }),
  );
  return {
    status: results.some((r) => r.required && r.data === null) ? 503 : 200,
    data: Object.fromEntries(results.map((r) => [r.name, r.data])),
    degraded: results.filter((r) => r.data === null).map((r) => r.name),
  };
}
