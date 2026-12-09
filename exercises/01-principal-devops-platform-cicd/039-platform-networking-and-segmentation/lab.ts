export type Input = {
  source: { namespace: string; labels: Record<string, string> };
  target: string;
  port: number;
};
export function run(i: Input) {
  return (
    i.port === 443 &&
    i.source.namespace === i.target &&
    Object.hasOwn(i.source.labels, "access") &&
    i.source.labels.access === i.target
  );
}
