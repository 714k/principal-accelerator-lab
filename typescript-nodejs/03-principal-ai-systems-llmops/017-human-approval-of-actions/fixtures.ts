import type { Input } from "./lab.ts";
import type { Scenario } from "../../shared/scenarios.ts";

export const scenarios = [
  {
    name: "baseline approved action",
    input: {
      approved: {
        tool: "credit",
        resource: "ticket-1",
        amount: 5,
      },
      proposed: {
        tool: "credit",
        resource: "ticket-1",
        amount: 5,
      },
      expires: 101,
      now: 100,
      approver: "lead",
    },
    expected: "execute-approved-action",
  },
  {
    name: "mutated amount",
    input: {
      approved: {
        tool: "credit",
        resource: "ticket-1",
        amount: 5,
      },
      proposed: {
        tool: "credit",
        resource: "ticket-1",
        amount: 50,
      },
      expires: 101,
      now: 100,
      approver: "lead",
    },
    expected: "deny:changed-arguments",
  },
  {
    name: "recovery unchanged proposal",
    input: {
      approved: {
        tool: "credit",
        resource: "ticket-1",
        amount: 5,
      },
      proposed: {
        tool: "credit",
        resource: "ticket-1",
        amount: 5,
      },
      expires: 101,
      now: 100,
      approver: "lead",
    },
    expected: "execute-approved-action",
  },
  {
    name: "expiry boundary",
    input: {
      approved: {
        tool: "credit",
        resource: "ticket-1",
        amount: 5,
      },
      proposed: {
        tool: "credit",
        resource: "ticket-1",
        amount: 5,
      },
      expires: 101,
      now: 101,
      approver: "lead",
    },
    expected: "deny:approval",
  },
] satisfies Scenario<Input>[];
