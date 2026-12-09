export type Input = {
  now: number;
  expires: number;
  owner: string;
  default: boolean;
  provider: boolean | null;
};
export function run(i: Input) {
  const expired = i.now >= i.expires;
  const governed = !!i.owner && !expired;
  return {
    value: governed && i.provider !== null ? i.provider : i.default,
    reason: !i.owner
      ? "missing-owner"
      : expired
        ? "expired"
        : i.provider === null
          ? "provider-unavailable"
          : "provider",
  };
}
