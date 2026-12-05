export type Input = {
  uid: number;
  readOnly: boolean;
  capabilities: string[];
  operation: "write-temp" | "write-root" | "chown";
};
export function run(i: Input) {
  const profile = i.uid > 0 && i.readOnly && i.capabilities.length === 0;
  if (!profile) return "reject-profile";
  return i.operation === "write-temp" ? "allow" : "deny";
}
