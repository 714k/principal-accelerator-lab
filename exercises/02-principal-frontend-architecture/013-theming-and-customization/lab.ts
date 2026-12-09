import { requireCondition as ensure } from "../../shared/validation.ts";
export type Input = {
  saved: "light" | "dark" | null;
  system: "light" | "dark";
  foreground: string;
  background: string;
  minimum: number;
};
function luminance(hex: string) {
  ensure(/^#[0-9a-f]{6}$/i.test(hex), "Invalid color");
  const c = [1, 3, 5]
    .map((p) => parseInt(hex.slice(p, p + 2), 16) / 255)
    .map((v) => (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4));
  return c[0]! * 0.2126 + c[1]! * 0.7152 + c[2]! * 0.0722;
}
export function run(i: Input) {
  const a = luminance(i.foreground),
    b = luminance(i.background);
  const contrast = (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05);
  return {
    theme: i.saved ?? i.system,
    contrast: Math.round(contrast * 100) / 100,
    passes: contrast >= i.minimum,
  };
}
