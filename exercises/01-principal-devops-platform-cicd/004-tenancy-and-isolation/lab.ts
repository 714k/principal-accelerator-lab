export type Tenant = "checkout" | "billing";
type Lease = { tenant: Tenant; units: number };
export class TenantPool {
  private leases = new Map<string, Lease>();
  private nextId = 0;
  private limits: Record<Tenant, number>;
  constructor(limits: Record<Tenant, number>) {
    if (Object.values(limits).some((n) => !Number.isInteger(n) || n < 1))
      throw new Error("Invalid limits");
    this.limits = { ...limits };
  }
  used(tenant: Tenant): number {
    return [...this.leases.values()]
      .filter((l) => l.tenant === tenant)
      .reduce((sum, l) => sum + l.units, 0);
  }
  acquire(actor: Tenant, target: Tenant, units: number): string {
    if (!Object.hasOwn(this.limits, actor) || actor !== target)
      throw new Error("Access denied");
    if (!Number.isInteger(units) || units < 1) throw new Error("Invalid units");
    if (this.used(target) + units > this.limits[target])
      throw new Error("Tenant quota exceeded");
    const id = `lease-${++this.nextId}`;
    this.leases.set(id, { tenant: target, units });
    return id;
  }
  release(actor: Tenant, id: string): boolean {
    const lease = this.leases.get(id);
    if (!lease) return false;
    if (lease.tenant !== actor) throw new Error("Access denied");
    return this.leases.delete(id);
  }
}
