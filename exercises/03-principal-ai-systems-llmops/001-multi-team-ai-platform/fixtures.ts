import type { Input } from "./lab.ts";
import type { Scenario } from "../../shared/scenarios.ts";

export const scenarios = [
  {
    name: "baseline",
    input: {
      team: "support",
      reservations: {
        support: 10,
        sales: 5,
      },
      used: {
        support: 3,
        sales: 1,
      },
      tokens: 4,
      restricted: false,
      provider: "public",
    },
    expected: "admit",
  },
  {
    name: "privacy failure",
    input: {
      team: "support",
      reservations: {
        support: 10,
        sales: 5,
      },
      used: {
        support: 3,
        sales: 1,
      },
      tokens: 4,
      restricted: true,
      provider: "public",
    },
    expected: "deny:privacy",
  },
  {
    name: "recovery private route",
    input: {
      team: "support",
      reservations: {
        support: 10,
        sales: 5,
      },
      used: {
        support: 3,
        sales: 1,
      },
      tokens: 4,
      restricted: true,
      provider: "private",
    },
    expected: "admit",
  },
  {
    name: "reservation exceeded",
    input: {
      team: "support",
      reservations: {
        support: 10,
        sales: 5,
      },
      used: {
        support: 3,
        sales: 1,
      },
      tokens: 8,
      restricted: false,
      provider: "public",
    },
    expected: "deny:quota",
  },
] satisfies Scenario<Input>[];
