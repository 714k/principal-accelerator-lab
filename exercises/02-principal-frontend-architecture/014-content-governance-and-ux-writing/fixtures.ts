import type { Input } from "./lab.ts";
import type { Scenario } from "../../shared/scenarios.ts";

export const scenarios = [
  {
    name: "baseline",
    input: {
      candidate: {
        en: "Pay",
        es: "Pay for ES",
      },
      required: ["en", "es"],
      previous: {
        en: "Save",
        es: "Save for ES",
      },
    },
    expected: {
      accepted: true,
      invalid: [],
      content: {
        en: "Pay",
        es: "Pay for ES",
      },
    },
  },
  {
    name: "markup denied",
    input: {
      candidate: {
        en: "<script>x</script>",
        es: "Pay for ES",
      },
      required: ["en", "es"],
      previous: {
        en: "Save",
        es: "Save for ES",
      },
    },
    expected: {
      accepted: false,
      invalid: ["en"],
      content: {
        en: "Save",
        es: "Save for ES",
      },
    },
  },
  {
    name: "recovery previous content",
    input: {
      candidate: {
        en: "Save",
        es: "Save for ES",
      },
      required: ["en", "es"],
      previous: {
        en: "Save",
        es: "Save for ES",
      },
    },
    expected: {
      accepted: true,
      invalid: [],
      content: {
        en: "Save",
        es: "Save for ES",
      },
    },
  },
  {
    name: "missing locale",
    input: {
      candidate: {
        en: "Pay",
      },
      required: ["en", "es"],
      previous: {
        en: "Save",
        es: "Save for ES",
      },
    },
    expected: {
      accepted: false,
      invalid: ["es"],
      content: {
        en: "Save",
        es: "Save for ES",
      },
    },
  },
] satisfies Scenario<Input>[];
