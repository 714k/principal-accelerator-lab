export type Region = "east" | "west";
export type Write = { id: string; service: "checkout" | "billing"; at: number };
export class RegionalStore {
  private primary: Region = "east";
  private epoch = 1;
  private data: Record<Region, Write[]> = { east: [], west: [] };
  token(): { region: Region; epoch: number } {
    return { region: this.primary, epoch: this.epoch };
  }
  records(region: Region): Write[] {
    return structuredClone(this.data[region]);
  }
  write(token: { region: Region; epoch: number }, record: Write): void {
    if (token.region !== this.primary || token.epoch !== this.epoch)
      throw new Error("Fenced writer");
    if (!record.id || !Number.isFinite(record.at) || record.at < 0)
      throw new Error("Invalid write");
    const existing = this.data[this.primary].find((r) => r.id === record.id);
    if (existing) {
      if (existing.service !== record.service || existing.at !== record.at)
        throw new Error("Idempotency conflict");
      return;
    }
    this.data[this.primary].push({ ...record });
  }
  replicate(): void {
    const target = this.primary === "east" ? "west" : "east";
    this.data[target] = this.records(this.primary);
  }
  promote(
    target: Region,
    maxLostWrites: number,
  ): { lostIds: string[]; epoch: number } {
    if (
      target === this.primary ||
      !Number.isInteger(maxLostWrites) ||
      maxLostWrites < 0
    )
      throw new Error("Invalid promotion");
    const present = new Set(this.data[target].map((r) => r.id));
    const lostIds = this.data[this.primary]
      .filter((r) => !present.has(r.id))
      .map((r) => r.id);
    if (lostIds.length > maxLostWrites)
      throw new Error("Data-loss budget exceeded");
    this.primary = target;
    this.epoch += 1;
    return { lostIds, epoch: this.epoch };
  }
}
