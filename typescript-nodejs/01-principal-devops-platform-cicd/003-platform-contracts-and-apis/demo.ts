import { compatibility, validateResponse, v1, v2, consumers } from "./lab.ts";
console.log(
  JSON.stringify(
    {
      exercise: "003",
      baseline: compatibility(v1, consumers),
      additive: compatibility(v2, consumers),
      breaking: compatibility(
        { quota: { type: "number", required: true } },
        consumers,
      ),
      validResponse: validateResponse(v2, {
        queueName: "billing",
        quota: 4,
        deadLetterQueue: "billing-dlq",
      }),
      invalidResponse: validateResponse(v2, {
        queueName: "billing",
        quota: "4",
      }),
      rollback: compatibility(v1, consumers),
    },
    null,
    2,
  ),
);
