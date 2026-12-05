import { integer } from "../../shared/validation.ts";
export type Input = {
  routes: { name: string; payload: string; budget: number }[];
};
export function run(i: Input) {
  return i.routes.map((r) => {
    integer(r.budget, "byte budget");
    const bytes = Buffer.byteLength(r.payload, "utf8");
    return { route: r.name, bytes, pass: bytes <= r.budget };
  });
}
