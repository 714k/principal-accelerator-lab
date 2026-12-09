import { integer } from "../../shared/validation.ts";
export type Input = {
  requests: number;
  revoked: boolean;
  refreshFails: boolean;
};
export async function run(i: Input) {
  integer(i.requests, "requests");
  let refreshes = 0;
  let pending: Promise<string> | undefined;
  const request = async () => {
    if (i.revoked) return "denied";
    pending ??= (async () => {
      refreshes++;
      await Promise.resolve();
      if (i.refreshFails) throw new Error("refresh failed");
      return "token";
    })();
    try {
      await pending;
      return "allowed";
    } catch {
      return "denied";
    }
  };
  const results = await Promise.all(
    Array.from({ length: i.requests }, request),
  );
  return { refreshes, results };
}
