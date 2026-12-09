import type { Input } from "./lab.ts";
import type { Scenario } from "../../shared/scenarios.ts";

export const scenarios = [
  {
    name: "baseline",
    input: {
      candidate: {
        en: "Pay",
        es: "Pagar",
      },
      required: ["en", "es"],
      previous: {
        en: "Save",
        es: "Guardar",
      },
    },
    expected: {
      accepted: true,
      invalid: [],
      content: {
        en: "Pay",
        es: "Pagar",
      },
    },
  },
  {
    name: "markup denied",
    input: {
      candidate: {
        en: "<script>x</script>",
        es: "Pagar",
      },
      required: ["en", "es"],
      previous: {
        en: "Save",
        es: "Guardar",
      },
    },
    expected: {
      accepted: false,
      invalid: ["en"],
      content: {
        en: "Save",
        es: "Guardar",
      },
    },
  },
  {
    name: "recovery previous content",
    input: {
      candidate: {
        en: "Save",
        es: "Guardar",
      },
      required: ["en", "es"],
      previous: {
        en: "Save",
        es: "Guardar",
      },
    },
    expected: {
      accepted: true,
      invalid: [],
      content: {
        en: "Save",
        es: "Guardar",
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
        es: "Guardar",
      },
    },
    expected: {
      accepted: false,
      invalid: ["es"],
      content: {
        en: "Save",
        es: "Guardar",
      },
    },
  },
] satisfies Scenario<Input>[];
