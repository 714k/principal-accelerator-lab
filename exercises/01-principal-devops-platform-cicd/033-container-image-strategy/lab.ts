export type Input = {
  requiredBase: string;
  images: { service: string; base: string; uid: number }[];
};
export function run(i: Input) {
  return {
    rebuild: i.images
      .filter((x) => x.base !== i.requiredBase)
      .map((x) => x.service)
      .sort(),
    blocked: i.images
      .filter(
        (x) =>
          !Number.isInteger(x.uid) ||
          x.uid <= 0 ||
          !x.base.startsWith("sha256:"),
      )
      .map((x) => x.service)
      .sort(),
  };
}
