import { DelayInjector, experiment } from "./lab.ts";
const injector = new DelayInjector();
const result = await experiment(injector, [0, 10, 40, 80], 25);
console.log(
  JSON.stringify(
    {
      exercise: "009",
      units: "measured local milliseconds",
      ...result,
      delayAfterCleanup: injector.delayMs,
      recovery: await experiment(injector, [0], 25),
    },
    null,
    2,
  ),
);
