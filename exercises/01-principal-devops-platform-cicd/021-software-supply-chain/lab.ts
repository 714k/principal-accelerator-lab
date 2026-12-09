import { generateKeyPairSync, sign, verify } from "node:crypto";
export type Input = {
  artifact: string;
  tamper: boolean;
  builder: string;
  critical: number;
  sbom: string[];
};
export function run(i: Input) {
  const keys = generateKeyPairSync("ed25519");
  const bytes = Buffer.from(i.artifact);
  const signature = sign(null, bytes, keys.privateKey);
  const valid = verify(
    null,
    Buffer.from(i.tamper ? i.artifact + "!" : i.artifact),
    keys.publicKey,
    signature,
  );
  const violations = [
    ...(!valid ? ["signature"] : []),
    ...(i.builder !== "trusted-ci" ? ["provenance"] : []),
    ...(i.critical > 0 ? ["vulnerabilities"] : []),
    ...(!i.sbom.length ? ["missing-sbom"] : []),
  ];
  return { allowed: !violations.length, violations };
}
