import {
  integer,
  requireCondition as ensure,
} from "../../shared/validation.ts";
export type Input = {
  text: string;
  size: number;
  overlap: number;
  team: string;
  allowed: string[];
};
export function run(i: Input) {
  integer(i.size, "chunk size", 1);
  integer(i.overlap, "overlap");
  ensure(i.overlap < i.size, "Overlap must be smaller");
  if (!i.allowed.includes(i.team)) return [];
  const words = i.text.trim() ? i.text.trim().split(/\s+/) : [];
  const chunks: { start: number; text: string }[] = [];
  for (let start = 0; start < words.length; start += i.size - i.overlap) {
    chunks.push({ start, text: words.slice(start, start + i.size).join(" ") });
    if (start + i.size >= words.length) break;
  }
  return chunks;
}
