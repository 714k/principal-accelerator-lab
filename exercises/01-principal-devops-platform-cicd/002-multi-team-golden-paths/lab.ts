export type Config = {
  service: string;
  templateVersion: 1 | 2;
  healthPath: string;
  telemetry: boolean;
  replicas: number;
  labels: Record<string, string>;
};
export function render(
  service: string,
  version: 1 | 2,
  labels: Record<string, string> = {},
): Config {
  if (!/^[a-z][a-z0-9-]*$/.test(service)) throw new Error("Invalid service");
  if (version !== 1 && version !== 2) throw new Error("Unsupported template");
  return {
    service,
    templateVersion: version,
    healthPath: version === 1 ? "/health" : "/healthz",
    telemetry: true,
    replicas: 2,
    labels: { ...labels },
  };
}
export function drift(actual: Config): string[] {
  const expected = render(actual.service, actual.templateVersion);
  return (["healthPath", "telemetry", "replicas"] as const).filter(
    (key) => actual[key] !== expected[key],
  );
}
export function migrate(actual: Config, version: 1 | 2): Config {
  if (drift(actual).length)
    throw new Error("Resolve managed-field drift before migration");
  return render(actual.service, version, actual.labels);
}
