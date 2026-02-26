export const sleep = (ms: number) =>
  new Promise<void>((resolve) => {
    setTimeout(resolve, ms);
  });

type RequestOptions = {
  delayMs?: number;
  shouldFail?: boolean;
};

export async function mockRequest<T>(
  payload: T,
  options?: RequestOptions,
): Promise<T> {
  await sleep(options?.delayMs ?? 750);

  if (options?.shouldFail) {
    throw new Error('Veri yuklenirken baglanti hatasi olustu.');
  }

  return payload;
}
