import type { Input } from "./lab.ts";
import type { Scenario } from "../../shared/scenarios.ts";

export const scenarios = [
  {
    name: "nonoverlapping merge",
    input: {
      revision: 1,
      fields: {
        name: "A",
        city: "X",
      },
      fieldVersions: {
        name: 1,
        city: 1,
      },
      patches: [
        {
          base: 1,
          changes: {
            name: "B",
          },
        },
        {
          base: 1,
          changes: {
            city: "Y",
          },
        },
      ],
    },
    expected: {
      revision: 3,
      fields: {
        name: "B",
        city: "Y",
      },
      conflicts: [],
    },
  },
  {
    name: "overlapping conflict",
    input: {
      revision: 1,
      fields: {
        name: "A",
        city: "X",
      },
      fieldVersions: {
        name: 1,
        city: 1,
      },
      patches: [
        {
          base: 1,
          changes: {
            name: "B",
          },
        },
        {
          base: 1,
          changes: {
            name: "C",
          },
        },
      ],
    },
    expected: {
      revision: 2,
      fields: {
        name: "B",
        city: "X",
      },
      conflicts: ["name"],
    },
  },
  {
    name: "recovery refreshed base",
    input: {
      revision: 1,
      fields: {
        name: "A",
        city: "X",
      },
      fieldVersions: {
        name: 1,
        city: 1,
      },
      patches: [
        {
          base: 1,
          changes: {
            name: "B",
          },
        },
        {
          base: 2,
          changes: {
            name: "C",
          },
        },
      ],
    },
    expected: {
      revision: 3,
      fields: {
        name: "C",
        city: "X",
      },
      conflicts: [],
    },
  },
  {
    name: "no queued edits",
    input: {
      revision: 1,
      fields: {
        name: "A",
        city: "X",
      },
      fieldVersions: {
        name: 1,
        city: 1,
      },
      patches: [],
    },
    expected: {
      revision: 1,
      fields: {
        name: "A",
        city: "X",
      },
      conflicts: [],
    },
  },
] satisfies Scenario<Input>[];
