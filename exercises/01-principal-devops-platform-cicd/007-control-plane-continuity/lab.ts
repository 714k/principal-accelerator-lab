export type Service = "checkout" | "billing";
export type Revision = "v1" | "v2";
export type State = Record<Service, Revision>;
export class Controller {
  private live: State;
  private available = true;
  private updates = 0;
  constructor(initial: State) {
    this.live = { ...initial };
  }
  setAvailable(available: boolean): void {
    this.available = available;
  }
  serve(service: Service): { status: 200; revision: Revision } {
    return { status: 200, revision: this.live[service] };
  }
  snapshot(): State {
    return { ...this.live };
  }
  updateCount(): number {
    return this.updates;
  }
  reconcile(desired: State, failAfter = Infinity): void {
    if (!this.available) throw new Error("Control plane unavailable");
    if (
      failAfter !== Infinity &&
      (!Number.isInteger(failAfter) || failAfter < 0)
    )
      throw new Error("Invalid failure point");
    if (
      Object.keys(desired).length !== 2 ||
      !["v1", "v2"].includes(desired.checkout) ||
      !["v1", "v2"].includes(desired.billing)
    ) {
      throw new Error("Invalid desired contract");
    }
    let changed = 0;
    for (const service of ["checkout", "billing"] as const) {
      if (this.live[service] === desired[service]) continue;
      if (changed === failAfter) throw new Error("Injected controller crash");
      this.live[service] = desired[service];
      this.updates++;
      changed++;
    }
  }
}
