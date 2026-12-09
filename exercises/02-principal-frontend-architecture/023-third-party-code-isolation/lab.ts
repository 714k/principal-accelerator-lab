export type Input = {
  sandbox: string[];
  readyAt: number | null;
  deadline: number;
  messageSource: string;
  expectedSource: string;
};
export function run(i: Input) {
  if (
    i.sandbox.includes("allow-same-origin") ||
    i.sandbox.includes("allow-top-navigation")
  )
    return "reject-sandbox";
  if (i.readyAt === null || i.readyAt > i.deadline) return "fallback";
  return i.messageSource === i.expectedSource ? "ready" : "reject-message";
}
