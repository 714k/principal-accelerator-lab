import { ratio, requireCondition as ensure } from "../../shared/validation.ts";
export type Input = { predictions: { confidence: number; correct: boolean }[] };
export function run(i: Input) {
  ensure(i.predictions.length > 0, "No labeled predictions");
  let squared = 0,
    confidence = 0,
    accuracy = 0;
  for (const p of i.predictions) {
    ratio(p.confidence, "confidence");
    const y = Number(p.correct);
    squared += (p.confidence - y) ** 2;
    confidence += p.confidence;
    accuracy += y;
  }
  const n = i.predictions.length;
  return {
    brier: Number((squared / n).toFixed(6)),
    gap: Number(Math.abs(confidence / n - accuracy / n).toFixed(6)),
  };
}
