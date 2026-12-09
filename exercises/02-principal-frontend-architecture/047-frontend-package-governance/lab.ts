export type Input = {
  private: boolean;
  registry: string;
  version: string;
  approved: string[];
  consumers: Record<string, string>;
};
export function run(i: Input) {
  const reasons = [
    ...(i.private && i.registry !== "internal"
      ? ["private-package-public-target"]
      : []),
    ...(!i.approved.includes(i.version) ? ["unapproved-release"] : []),
    ...Object.entries(i.consumers)
      .filter(([, v]) => !i.approved.includes(v))
      .map(([name]) => name + ":unapproved-resolution"),
  ];
  return { allowed: !reasons.length, reasons };
}
