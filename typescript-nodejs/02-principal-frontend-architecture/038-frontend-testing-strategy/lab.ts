export type Input = { label: string; payload: Record<string, unknown> };
export function run(i: Input) {
  const unitPass = i.label.trim().length > 0;
  let route: string | null = null;
  const shell = (event: Record<string, unknown>) => {
    if (typeof event.path === "string" && event.path.startsWith("/"))
      route = event.path;
  };
  const button = (callback: (e: Record<string, unknown>) => void) =>
    callback(i.payload);
  button(shell);
  return { unitPass, integrationPass: route !== null, route };
}
