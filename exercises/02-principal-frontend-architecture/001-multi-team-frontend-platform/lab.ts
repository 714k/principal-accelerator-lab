export type Input = {
  apps: { name: string; builder: string; contract: number }[];
  supported: number[];
};
export function run(i: Input) {
  return i.apps.map((a) => ({
    app: a.name,
    accepted: i.supported.includes(a.contract),
    manifest: { entry: a.name + "/index.js", contract: a.contract },
  }));
}
