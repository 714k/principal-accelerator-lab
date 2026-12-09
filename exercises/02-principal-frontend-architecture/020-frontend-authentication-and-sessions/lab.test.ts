import { run } from "./lab.ts";
import { scenarios } from "./fixtures.ts";
import { verify } from "../../shared/scenarios.ts";

verify(run, scenarios);
