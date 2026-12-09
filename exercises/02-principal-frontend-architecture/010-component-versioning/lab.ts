import {
  integer,
  requireCondition as ensure,
} from "../../shared/validation.ts";
export type Input = { version: "v1" | "broken-v2" | "bridge"; clicks: number };
export function run(i: Input) {
  integer(i.clicks, "clicks");
  ensure(i.clicks <= 1000, "Too many clicks");
  let saves = 0;
  const onSave = () => {
    saves++;
  };
  const click = () => {
    onSave();
    if (i.version === "broken-v2") onSave();
  };
  for (let n = 0; n < i.clicks; n++) click();
  return { saves, compatible: saves === i.clicks };
}
