import { requireCondition as ensure } from "../../shared/validation.ts";
export type Input = { version: number; variant: string; label: string };
export function run(i: Input) {
  ensure(i.version === 1 || i.version === 2, "Unsupported version");
  const allowed = i.version === 1 ? ["primary"] : ["primary", "danger"];
  ensure(allowed.includes(i.variant), "Unsupported variant");
  const text = i.label
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
  return (
    '<button type="button" data-variant="' +
    i.variant +
    '">' +
    text +
    "</button>"
  );
}
