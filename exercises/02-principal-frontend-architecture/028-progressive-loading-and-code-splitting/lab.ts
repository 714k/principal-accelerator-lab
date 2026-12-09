export type Input = { draft: string; chunkAvailable: boolean };
export async function run(i: Input) {
  let view: string;
  try {
    const module = await import(
      i.chunkAvailable
        ? 'data:text/javascript,export default "billing-ready"'
        : 'data:text/javascript,throw new Error("missing chunk")'
    );
    view = module.default as string;
  } catch {
    view = "billing-fallback";
  }
  return { draft: i.draft, view };
}
