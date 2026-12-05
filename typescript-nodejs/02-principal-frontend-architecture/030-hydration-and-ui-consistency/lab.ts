export type Input = {
  server: { time: number; theme: string };
  client: { time: number; theme: string };
  useSnapshot: boolean;
};
export function run(i: Input) {
  const first = i.useSnapshot ? i.server : i.client;
  return {
    initialMatch:
      first.time === i.server.time && first.theme === i.server.theme,
    initial: { ...first },
    afterEffect: { ...i.client },
  };
}
