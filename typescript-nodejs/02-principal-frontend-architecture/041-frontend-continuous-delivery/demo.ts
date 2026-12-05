import { run } from "./lab.ts";
import { scenarios } from "./fixtures.ts";
import { demonstrate } from "../../shared/scenarios.ts";

await demonstrate(run, scenarios);
