export type Input = {
  shared: { user: string; theme: string };
  adapters: { name: string; user: string; theme: string }[];
};
export function run(i: Input) {
  const incompatible = i.adapters
    .filter((a) => a.user !== i.shared.user || a.theme !== i.shared.theme)
    .map((a) => a.name);
  return { compatible: !incompatible.length, incompatible };
}
