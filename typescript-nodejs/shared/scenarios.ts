import assert from "node:assert/strict";
import test from "node:test";

export type Scenario<T> = { name: string; input: T } & (
  | { expected: unknown; error?: never }
  | { error: string; expected?: never }
);

export function verify<T>(
  run: (input: T) => unknown | Promise<unknown>,
  scenarios: readonly Scenario<T>[],
): void {
  for (const scenario of scenarios) {
    test(scenario.name, async () => {
      const input = structuredClone(scenario.input);
      if ("error" in scenario) {
        await assert.rejects(
          async () => run(input),
          (error) =>
            error instanceof Error && error.message.includes(scenario.error!),
        );
      } else {
        assert.deepEqual(await run(input), scenario.expected);
      }
      assert.deepEqual(
        input,
        scenario.input,
        "A scenario must not mutate its caller-owned input",
      );
    });
  }
}

export async function demonstrate<T>(
  run: (input: T) => unknown | Promise<unknown>,
  scenarios: readonly Scenario<T>[],
): Promise<void> {
  for (const scenario of scenarios) {
    let rejected = false;
    try {
      const result = await run(structuredClone(scenario.input));
      console.log(JSON.stringify({ scenario: scenario.name, result }));
    } catch (error) {
      if (
        !("error" in scenario) ||
        !(error instanceof Error) ||
        !error.message.includes(scenario.error!)
      )
        throw error;
      rejected = true;
      console.log(
        JSON.stringify({ scenario: scenario.name, rejected: error.message }),
      );
    }
    if ("error" in scenario && !rejected)
      throw new Error(`Expected rejection: ${scenario.error}`);
  }
}
