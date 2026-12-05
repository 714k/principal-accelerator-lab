import { requireCondition as ensure } from "../../shared/validation.ts";
export type Input = {
  locale: string;
  key: string;
  translations: Record<string, Record<string, string>>;
};
export function run(i: Input) {
  const local = Object.hasOwn(i.translations, i.locale)
    ? i.translations[i.locale]
    : undefined;
  const fallback = i.translations.en;
  const own = local && Object.hasOwn(local, i.key) ? local[i.key] : undefined;
  const text =
    own ??
    (fallback && Object.hasOwn(fallback, i.key) ? fallback[i.key] : undefined);
  ensure(typeof text === "string", "Missing fallback");
  return {
    text,
    fallback: own === undefined,
    direction: ["ar", "he", "fa"].includes(i.locale.split("-")[0]!)
      ? "rtl"
      : "ltr",
  };
}
