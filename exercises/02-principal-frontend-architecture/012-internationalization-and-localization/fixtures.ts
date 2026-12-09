import type { Input } from "./lab.ts";
import type { Scenario } from "../../shared/scenarios.ts";

export const scenarios = [
  {
    name: "fallback RTL",
    input: {
      locale: "ar",
      key: "save",
      translations: {
        en: {
          save: "Save",
        },
        es: {
          save: "Save for ES",
        },
        ar: {},
      },
    },
    expected: {
      text: "Save",
      fallback: true,
      direction: "rtl",
    },
  },
  {
    name: "missing required copy",
    input: {
      locale: "ar",
      key: "unknown",
      translations: {
        en: {
          save: "Save",
        },
        es: {
          save: "Save for ES",
        },
        ar: {},
      },
    },
    error: "Missing fallback",
  },
  {
    name: "recovery translation",
    input: {
      locale: "ar",
      key: "save",
      translations: {
        en: {
          save: "Save",
        },
        ar: {
          save: "Save for AR",
        },
      },
    },
    expected: {
      text: "Save for AR",
      fallback: false,
      direction: "rtl",
    },
  },
  {
    name: "regional locale direction",
    input: {
      locale: "ar-EG",
      key: "save",
      translations: {
        en: {
          save: "Save",
        },
        es: {
          save: "Save for ES",
        },
        ar: {},
      },
    },
    expected: {
      text: "Save",
      fallback: true,
      direction: "rtl",
    },
  },
] satisfies Scenario<Input>[];
