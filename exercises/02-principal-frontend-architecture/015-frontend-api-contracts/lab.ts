export type Input = { status: unknown };
export function run(i: Input) {
  switch (i.status) {
    case "paid":
      return { state: "success", canRetry: false };
    case "pending":
      return { state: "waiting", canRetry: false };
    case "failed":
      return { state: "error", canRetry: true };
    default:
      return { state: "unavailable", canRetry: false };
  }
}
