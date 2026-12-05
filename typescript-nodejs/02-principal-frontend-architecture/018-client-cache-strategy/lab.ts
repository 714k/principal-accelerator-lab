export type Input = {
  session: string;
  resource: string;
  revision: number;
  expected: number;
  value: string;
  next: string;
};
export function run(i: Input) {
  const accepted = i.revision === i.expected;
  return {
    key: JSON.stringify([i.session, i.resource]),
    accepted,
    revision: accepted ? i.revision + 1 : i.revision,
    value: accepted ? i.next : i.value,
  };
}
